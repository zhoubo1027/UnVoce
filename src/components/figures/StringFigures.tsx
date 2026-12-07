import { Frame } from "@/components/figures/Frame";
import { amber, dim, glow, ink, line, mist, spruce, spruceBright } from "@/components/figures/theme";
import type { FingerDot, FretChord } from "@/data/figures";

export function StringsFigure({
  strings,
  gaps,
  label,
}: {
  strings: { name: string; pitch: string }[];
  gaps?: string[];
  label: string;
}) {
  const w = 640;
  const h = 270;
  const count = strings.length;
  const span = Math.min(420, 76 * (count - 1));
  const x0 = (w - span) / 2;
  const step = count > 1 ? span / (count - 1) : 0;
  const neckLeft = x0 - 34;
  const neckRight = x0 + span + 34;

  return (
    <Frame w={w} h={h} label={label}>
      <rect x={neckLeft} y={46} width={neckRight - neckLeft} height={150} rx={6} fill={ink} stroke={line} />
      <rect x={neckLeft} y={40} width={neckRight - neckLeft} height={10} fill={amber} opacity={0.55} />
      <text x={w / 2} y={26} textAnchor="middle" fill={dim} fontSize={12}>
        Strings from lowest (left) to highest (right)
      </text>
      {strings.map((string, index) => {
        const x = x0 + index * step;
        const thickness = 4.2 - (index * 3) / Math.max(1, count - 1);
        return (
          <g key={string.name + index}>
            <line x1={x} y1={50} x2={x} y2={196} stroke={mist} strokeWidth={thickness} strokeLinecap="round" />
            <circle cx={x} cy={222} r={19} fill={spruce} stroke={spruceBright} />
            <text x={x} y={228} textAnchor="middle" fill={mist} fontSize={18} fontWeight={600}>
              {string.name}
            </text>
            <text x={x} y={256} textAnchor="middle" fill={dim} fontSize={11}>
              {string.pitch}
            </text>
          </g>
        );
      })}
      {gaps?.map((gap, index) => {
        const x = x0 + index * step + step / 2;
        return (
          <text key={`${gap}-${index}`} x={x} y={122} textAnchor="middle" fill={glow} fontSize={12} fontWeight={600}>
            {gap}
          </text>
        );
      })}
    </Frame>
  );
}

export function BowFigure({ label }: { label: string }) {
  const w = 640;
  const h = 330;
  return (
    <Frame w={w} h={h} label={label}>
      <text x={24} y={30} fill={mist} fontSize={13} fontWeight={600}>
        Where on the bow
      </text>
      <path d="M60 100 Q330 70 600 96" stroke={mist} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M72 112 L600 100" stroke={dim} strokeWidth={5} opacity={0.65} />
      <rect x={46} y={92} width={42} height={28} rx={4} fill={amber} />
      <polygon points="600,96 614,102 600,108" fill={mist} />
      {[
        { x: 66, title: "Frog", note: "Most weight, biggest attack", anchor: "start" as const, tx: 30 },
        { x: 330, title: "Middle", note: "Balanced, easy control", anchor: "middle" as const, tx: 330 },
        { x: 580, title: "Tip", note: "Lightest, most delicate", anchor: "end" as const, tx: 614 },
      ].map((part) => (
        <g key={part.title}>
          <line x1={part.x} y1={124} x2={part.x} y2={146} stroke={line} />
          <text x={part.tx} y={164} textAnchor={part.anchor} fill={glow} fontSize={14} fontWeight={600}>
            {part.title}
          </text>
          <text x={part.tx} y={182} textAnchor={part.anchor} fill={dim} fontSize={11}>
            {part.note}
          </text>
        </g>
      ))}

      <text x={24} y={222} fill={mist} fontSize={13} fontWeight={600}>
        Where on the string
      </text>
      <rect x={60} y={240} width={110} height={36} fill={ink} stroke={line} />
      <text x={115} y={263} textAnchor="middle" fill={dim} fontSize={11}>
        Fingerboard
      </text>
      <rect x={490} y={232} width={14} height={52} fill={amber} opacity={0.8} />
      <text x={560} y={263} textAnchor="middle" fill={dim} fontSize={11}>
        Bridge
      </text>
      <line x1={170} y1={258} x2={490} y2={258} stroke={mist} strokeWidth={2} />
      {[
        { x1: 170, x2: 250, title: "Sul tasto", note: "soft, airy", color: spruceBright },
        { x1: 250, x2: 410, title: "Normal", note: "full, centered", color: amber },
        { x1: 410, x2: 490, title: "Sul ponticello", note: "glassy, edgy", color: "#d9806f" },
      ].map((zone) => (
        <g key={zone.title}>
          <rect x={zone.x1} y={244} width={zone.x2 - zone.x1} height={28} fill={zone.color} opacity={0.28} />
          <text x={(zone.x1 + zone.x2) / 2} y={304} textAnchor="middle" fill={mist} fontSize={12} fontWeight={600}>
            {zone.title}
          </text>
          <text x={(zone.x1 + zone.x2) / 2} y={320} textAnchor="middle" fill={dim} fontSize={11}>
            {zone.note}
          </text>
        </g>
      ))}
    </Frame>
  );
}

export function FingerboardFigure({
  string,
  dots,
  label,
}: {
  string: string;
  dots: FingerDot[];
  label: string;
}) {
  const w = 640;
  const h = 250;
  const nut = 80;
  const unit = 64;
  const y = 130;
  const xOf = (semitones: number) => nut + 24 + semitones * unit;
  const sorted = [...dots].sort((a, b) => a.semitones - b.semitones);
  const maxSemi = sorted[sorted.length - 1]?.semitones ?? 7;

  return (
    <Frame w={w} h={h} label={label}>
      <text x={24} y={28} fill={mist} fontSize={13} fontWeight={600}>
        {string} string, fingers numbered 0 (open) to 4
      </text>
      <rect x={nut} y={y - 30} width={8} height={60} fill={amber} />
      <line x1={nut} y1={y} x2={xOf(maxSemi) + 50} y2={y} stroke={mist} strokeWidth={3} />
      {Array.from({ length: maxSemi + 1 }, (_, index) => (
        <line key={index} x1={xOf(index)} y1={y - 22} x2={xOf(index)} y2={y + 22} stroke={line} strokeDasharray="3 4" />
      ))}
      {sorted.map((dot, index) => {
        const x = xOf(dot.semitones);
        const next = sorted[index + 1];
        const half = next ? next.semitones - dot.semitones === 1 : false;
        return (
          <g key={dot.finger}>
            <circle
              cx={x}
              cy={y}
              r={19}
              fill={dot.finger === 0 ? ink : spruce}
              stroke={dot.finger === 0 ? mist : spruceBright}
              strokeWidth={dot.finger === 0 ? 1.5 : 2}
            />
            <text x={x} y={y + 6} textAnchor="middle" fill={mist} fontSize={17} fontWeight={600}>
              {dot.finger}
            </text>
            <text x={x} y={y + 54} textAnchor="middle" fill={glow} fontSize={15} fontWeight={600}>
              {dot.note}
            </text>
            {next ? (
              <g>
                <path
                  d={`M${x + 8} ${y - 36} Q${(x + xOf(next.semitones)) / 2} ${y - 62} ${xOf(next.semitones) - 8} ${y - 36}`}
                  stroke={half ? amber : dim}
                  strokeWidth={2}
                  fill="none"
                />
                <text
                  x={(x + xOf(next.semitones)) / 2}
                  y={y - 66}
                  textAnchor="middle"
                  fill={half ? glow : dim}
                  fontSize={12}
                  fontWeight={half ? 700 : 500}
                >
                  {half ? "half step" : "whole step"}
                </text>
              </g>
            ) : null}
          </g>
        );
      })}
      <text x={nut - 6} y={y + 4} textAnchor="end" fill={dim} fontSize={11}>
        nut
      </text>
    </Frame>
  );
}

export function FretsFigure({ chords, label }: { chords: FretChord[]; label: string }) {
  const w = 640;
  const boxW = Math.min(200, w / chords.length);
  const startX = (w - boxW * chords.length) / 2;
  const h = 250;
  const rows = 4;
  const rowH = 30;
  const top = 82;
  const gap = 20;

  return (
    <Frame w={w} h={h} label={label}>
      {chords.map((chord, chordIndex) => {
        const left = startX + chordIndex * boxW + (boxW - gap * 5) / 2;
        return (
          <g key={chord.name}>
            <text x={left + (gap * 5) / 2} y={34} textAnchor="middle" fill={glow} fontSize={22} fontWeight={700}>
              {chord.name}
            </text>
            <rect x={left - 1} y={top - 4} width={gap * 5 + 2} height={5} fill={mist} />
            {Array.from({ length: rows }, (_, row) => (
              <line key={row} x1={left} y1={top + (row + 1) * rowH} x2={left + gap * 5} y2={top + (row + 1) * rowH} stroke={dim} />
            ))}
            {Array.from({ length: 6 }, (_, string) => (
              <line key={string} x1={left + string * gap} y1={top} x2={left + string * gap} y2={top + rows * rowH} stroke={mist} strokeWidth={1 + (5 - string) * 0.18} />
            ))}
            {chord.frets.map((fret, string) => {
              const x = left + string * gap;
              if (fret === null) {
                return (
                  <text key={string} x={x} y={top - 14} textAnchor="middle" fill={dim} fontSize={14}>
                    ×
                  </text>
                );
              }
              if (fret === 0) {
                return <circle key={string} cx={x} cy={top - 20} r={5} fill="none" stroke={mist} strokeWidth={1.5} />;
              }
              return (
                <g key={string}>
                  <circle cx={x} cy={top + (fret - 0.5) * rowH} r={9} fill={spruceBright} />
                  <text x={x} y={top + (fret - 0.5) * rowH + 4} textAnchor="middle" fill={ink} fontSize={11} fontWeight={700}>
                    {chord.fingers[string] ?? ""}
                  </text>
                </g>
              );
            })}
            {["E", "A", "D", "G", "B", "E"].map((name, string) => (
              <text key={`${name}${string}`} x={left + string * gap} y={top + rows * rowH + 20} textAnchor="middle" fill={dim} fontSize={10}>
                {name}
              </text>
            ))}
          </g>
        );
      })}
      <text x={w / 2} y={h - 8} textAnchor="middle" fill={dim} fontSize={11}>
        Lines up and down are strings (low to high). Lines across are frets. × = do not play, ○ = open, numbers = fingers.
      </text>
    </Frame>
  );
}
