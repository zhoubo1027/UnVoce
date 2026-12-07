import { Frame } from "@/components/figures/Frame";
import {
  amber,
  dim,
  glow,
  ink,
  line,
  mist,
  rose,
  sky,
  spruce,
  spruceBright,
  isBlack,
  midiName,
} from "@/components/figures/theme";
import type { KeyHighlight, RangeItem } from "@/data/figures";

const whiteLetters: Record<number, string> = { 0: "C", 2: "D", 4: "E", 5: "F", 7: "G", 9: "A", 11: "B" };

export function KeyboardFigure({
  from,
  to,
  highlights = [],
  groups = false,
  label,
}: {
  from: number;
  to: number;
  highlights?: KeyHighlight[];
  groups?: boolean;
  label: string;
}) {
  const whites: number[] = [];
  for (let midi = from; midi <= to; midi += 1) if (!isBlack(midi)) whites.push(midi);
  const keyW = Math.min(52, 600 / whites.length);
  const w = Math.max(640, whites.length * keyW + 40);
  const left = (w - whites.length * keyW) / 2;
  const top = groups ? 56 : 34;
  const keyH = 170;
  const blackH = 104;
  const h = top + keyH + 44;
  const highlight = new Map(highlights.map((item) => [item.midi, item]));
  const whiteIndex = new Map(whites.map((midi, index) => [midi, index]));

  const blackKeys: { midi: number; x: number }[] = [];
  for (let midi = from; midi <= to; midi += 1) {
    if (!isBlack(midi)) continue;
    const before = whiteIndex.get(midi - 1);
    if (before === undefined) continue;
    blackKeys.push({ midi, x: left + (before + 1) * keyW - keyW * 0.3 });
  }

  const bracketGroups: { start: number; end: number; count: number }[] = [];
  if (groups) {
    let run: number[] = [];
    const flush = () => {
      if (run.length) {
        bracketGroups.push({ start: run[0], end: run[run.length - 1], count: run.length });
        run = [];
      }
    };
    for (let midi = from; midi <= to; midi += 1) {
      if (isBlack(midi)) run.push(midi);
      else if (midi % 12 === 4 || midi % 12 === 11) flush();
    }
    flush();
  }
  const xOfBlack = (midi: number) => blackKeys.find((key) => key.midi === midi)?.x ?? 0;

  return (
    <Frame w={w} h={h} label={label}>
      {whites.map((midi, index) => {
        const mark = highlight.get(midi);
        const x = left + index * keyW;
        return (
          <g key={midi}>
            <rect
              x={x}
              y={top}
              width={keyW}
              height={keyH}
              fill={mark ? (mark.tone === "spruce" ? spruceBright : glow) : mist}
              stroke={ink}
              strokeWidth={2}
            />
            <text x={x + keyW / 2} y={top + keyH - 12} textAnchor="middle" fill={ink} fontSize={13} fontWeight={600}>
              {whiteLetters[midi % 12]}
              {midi % 12 === 0 ? <tspan fontSize={9}>{Math.floor(midi / 12) - 1}</tspan> : null}
            </text>
            {mark?.text ? (
              <text x={x + keyW / 2} y={top + keyH - 38} textAnchor="middle" fill={ink} fontSize={20} fontWeight={700}>
                {mark.text}
              </text>
            ) : null}
          </g>
        );
      })}
      {blackKeys.map((key) => {
        const mark = highlight.get(key.midi);
        return (
          <g key={key.midi}>
            <rect
              x={key.x}
              y={top}
              width={keyW * 0.6}
              height={blackH}
              fill={mark ? (mark.tone === "spruce" ? spruce : amber) : "#050807"}
              stroke={ink}
              rx={2}
            />
            {mark?.text ? (
              <text x={key.x + keyW * 0.3} y={top + blackH - 14} textAnchor="middle" fill={mist} fontSize={13} fontWeight={700}>
                {mark.text}
              </text>
            ) : null}
          </g>
        );
      })}
      {bracketGroups.map((group) => {
        const x1 = xOfBlack(group.start);
        const x2 = xOfBlack(group.end) + keyW * 0.6;
        return (
          <g key={group.start}>
            <path d={`M${x1} ${top - 10} V${top - 18} H${x2} V${top - 10}`} fill="none" stroke={glow} strokeWidth={1.5} />
            <text x={(x1 + x2) / 2} y={top - 24} textAnchor="middle" fill={glow} fontSize={12} fontWeight={600}>
              {group.count} black keys
            </text>
          </g>
        );
      })}
      <text x={w / 2} y={h - 12} textAnchor="middle" fill={dim} fontSize={11}>
        {midiName(from)} to {midiName(to)}
      </text>
    </Frame>
  );
}

export function PianoPostureFigure({ label }: { label: string }) {
  const w = 640;
  const h = 350;
  const floor = 290;
  const stroke = { stroke: mist, strokeWidth: 8, strokeLinecap: "round" as const, fill: "none" };
  return (
    <Frame w={w} h={h} label={label}>
      <line x1={30} y1={floor} x2={610} y2={floor} stroke={line} strokeWidth={2} />
      <rect x={110} y={196} width={110} height={16} rx={3} fill={spruce} />
      <rect x={128} y={212} width={10} height={floor - 212} fill={spruce} />
      <rect x={192} y={212} width={10} height={floor - 212} fill={spruce} />
      <rect x={440} y={90} width={90} height={130} fill={ink} stroke={line} />
      <rect x={340} y={176} width={100} height={22} fill={ink} stroke={line} />
      <rect x={340} y={170} width={100} height={8} fill={mist} />
      <rect x={452} y={220} width={10} height={floor - 220} fill={ink} stroke={line} />
      <circle cx={178} cy={64} r={22} fill="none" stroke={mist} strokeWidth={5} />
      <path d="M170 94 L168 188" {...stroke} />
      <path d="M174 110 L200 160 L344 168" {...stroke} stroke={glow} />
      <path d="M168 190 L290 192 L292 280 L322 284" {...stroke} />
      {[
        { x: 330, y: 30, title: "Forearms level", note: "wrists even with the keys" },
        { x: 24, y: 120, title: "Sit tall", note: "front half of the bench" },
        { x: 300, y: 318, title: "Feet flat", note: "knees under the keyboard" },
      ].map((tip) => (
        <g key={tip.title}>
          <text x={tip.x} y={tip.y} fill={glow} fontSize={13} fontWeight={700}>
            {tip.title}
          </text>
          <text x={tip.x} y={tip.y + 16} fill={dim} fontSize={11}>
            {tip.note}
          </text>
        </g>
      ))}
    </Frame>
  );
}

export function PianoPedalsFigure({ label }: { label: string }) {
  const w = 640;
  const h = 250;
  const pedals = [
    { x: 150, title: "Left", name: "una corda", note: "softer, slightly veiled tone" },
    { x: 320, title: "Middle", name: "sostenuto", note: "holds only the notes already down" },
    { x: 490, title: "Right", name: "sustain", note: "lifts all dampers; notes keep ringing" },
  ];
  return (
    <Frame w={w} h={h} label={label}>
      <rect x={70} y={60} width={500} height={14} fill={ink} stroke={line} />
      {pedals.map((pedal) => (
        <g key={pedal.title}>
          <rect x={pedal.x - 24} y={92} width={48} height={70} rx={8} fill={amber} opacity={pedal.title === "Right" ? 1 : 0.55} />
          <text x={pedal.x} y={34} textAnchor="middle" fill={dim} fontSize={11}>
            piano
          </text>
          <text x={pedal.x} y={192} textAnchor="middle" fill={glow} fontSize={15} fontWeight={700}>
            {pedal.title}: {pedal.name}
          </text>
          <text x={pedal.x} y={212} textAnchor="middle" fill={dim} fontSize={11}>
            {pedal.note}
          </text>
        </g>
      ))}
    </Frame>
  );
}

export function HarpFigure({ label }: { label: string }) {
  const w = 640;
  const h = 360;
  const count = 14;
  const names = ["C", "D", "E", "F", "G", "A", "B", "C", "D", "E", "F", "G", "A", "B"];
  const neckY = (x: number) => 70 + (x - 70) * 0.2;
  const bodyY = (x: number) => 310 - (x - 70) * 0.22;
  const xs = Array.from({ length: count }, (_, index) => 112 + index * (440 / (count - 1)));
  return (
    <Frame w={w} h={h} label={label}>
      <path d={`M70 70 L570 ${neckY(570)} L570 ${bodyY(570)} L70 310 Z`} fill={ink} stroke={line} />
      <rect x={58} y={40} width={26} height={290} rx={6} fill={spruce} />
      <path d={`M58 56 Q300 20 590 ${neckY(570) - 6}`} stroke={amber} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d={`M84 316 L590 ${bodyY(570) + 12}`} stroke={amber} strokeWidth={7} fill="none" strokeLinecap="round" />
      {xs.map((x, index) => {
        const name = names[index];
        const color = name === "C" ? rose : name === "F" ? sky : mist;
        return (
          <g key={index}>
            <line x1={x} y1={neckY(x) + 4} x2={x} y2={bodyY(x) - 2} stroke={color} strokeWidth={name === "C" || name === "F" ? 2.6 : 1.4} />
            <text x={x} y={neckY(x) - 8} textAnchor="middle" fill={color} fontSize={12} fontWeight={name === "C" || name === "F" ? 700 : 500}>
              {name}
            </text>
          </g>
        );
      })}
      <g>
        <line x1={300} y1={344} x2={324} y2={344} stroke={rose} strokeWidth={3} />
        <text x={330} y={348} fill={dim} fontSize={11}>C strings (red)</text>
        <line x1={440} y1={344} x2={464} y2={344} stroke={sky} strokeWidth={3} />
        <text x={470} y={348} fill={dim} fontSize={11}>F strings (black or dark blue)</text>
      </g>
    </Frame>
  );
}

export function HarpPedalsFigure({ label }: { label: string }) {
  const w = 640;
  const h = 300;
  const letters = ["D", "C", "B", "E", "F", "G", "A"];
  const xs = letters.map((_, index) => 215 + index * 52 + (index >= 3 ? 22 : 0));
  const slotTop = 52;
  const ticks = [slotTop + 20, slotTop + 62, slotTop + 104];
  return (
    <Frame w={w} h={h} label={label}>
      {letters.map((letter, index) => (
        <g key={letter}>
          <rect x={xs[index] - 15} y={slotTop} width={30} height={124} rx={6} fill={ink} stroke={line} />
          <rect x={xs[index] - 13} y={ticks[1] - 8} width={26} height={16} rx={4} fill={amber} />
          <text x={xs[index]} y={slotTop + 148} textAnchor="middle" fill={mist} fontSize={18} fontWeight={700}>
            {letter}
          </text>
        </g>
      ))}
      {ticks.map((tick, index) => (
        <g key={tick}>
          <line x1={176} y1={tick} x2={xs[6] + 30} y2={tick} stroke={line} strokeDasharray="3 5" />
          <text x={168} y={tick + 4} textAnchor="end" fill={glow} fontSize={12} fontWeight={600}>
            {["flat ♭ (up)", "natural ♮ (middle)", "sharp ♯ (down)"][index]}
          </text>
        </g>
      ))}
      <path d={`M${xs[0] - 15} 232 V240 H${xs[2] + 15} V232`} fill="none" stroke={dim} />
      <text x={(xs[0] + xs[2]) / 2} y={258} textAnchor="middle" fill={dim} fontSize={12}>
        Left foot
      </text>
      <path d={`M${xs[3] - 15} 232 V240 H${xs[6] + 15} V232`} fill="none" stroke={dim} />
      <text x={(xs[3] + xs[6]) / 2} y={258} textAnchor="middle" fill={dim} fontSize={12}>
        Right foot
      </text>
      <text x={w / 2} y={28} textAnchor="middle" fill={dim} fontSize={12}>
        Each pedal changes its letter on every octave of the harp
      </text>
      <text x={w / 2} y={286} textAnchor="middle" fill={dim} fontSize={11}>
        Shown here with every pedal in the natural position
      </text>
    </Frame>
  );
}

export function RangeFigure({ items, label }: { items: RangeItem[]; label: string }) {
  const w = 640;
  const rowH = 36;
  const h = 70 + items.length * rowH;
  const left = 130;
  const right = 620;
  const lo = 21;
  const hi = 108;
  const x = (midi: number) => left + ((midi - lo) / (hi - lo)) * (right - left);
  const octaves = [24, 36, 48, 60, 72, 84, 96, 108];
  return (
    <Frame w={w} h={h} label={label}>
      {octaves.map((midi) => (
        <g key={midi}>
          <line x1={x(midi)} y1={36} x2={x(midi)} y2={h - 26} stroke={midi === 60 ? amber : line} strokeDasharray={midi === 60 ? "" : "3 5"} />
          <text x={x(midi)} y={28} textAnchor="middle" fill={midi === 60 ? glow : dim} fontSize={10}>
            {midi === 60 ? "middle C" : `C${midi / 12 - 1}`}
          </text>
        </g>
      ))}
      {items.map((item, index) => {
        const y = 44 + index * rowH;
        return (
          <g key={item.name}>
            <text x={left - 12} y={y + 17} textAnchor="end" fill={mist} fontSize={13} fontWeight={600}>
              {item.name}
            </text>
            <rect
              x={x(item.low)}
              y={y + 3}
              width={Math.max(6, x(item.high) - x(item.low))}
              height={22}
              rx={11}
              fill={item.tone === "spruce" ? spruceBright : amber}
              opacity={0.9}
            />
            <text x={(x(item.low) + x(item.high)) / 2} y={y + 18} textAnchor="middle" fill={ink} fontSize={11} fontWeight={700}>
              {item.text}
            </text>
          </g>
        );
      })}
      <text x={w / 2} y={h - 8} textAnchor="middle" fill={dim} fontSize={11}>
        Low pitches on the left, high pitches on the right
      </text>
    </Frame>
  );
}
