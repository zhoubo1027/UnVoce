import { Frame } from "@/components/figures/Frame";
import {
  amber,
  dim,
  glow,
  ink,
  line,
  mist,
  musicFont,
  rose,
  sky,
  spruce,
  spruceBright,
} from "@/components/figures/theme";
import type { Clef, FormSection, StaffColumn } from "@/data/figures";

const clefInfo: Record<Clef, { glyph: string; basePos: number; name: string }> = {
  treble: { glyph: "\u{1D11E}", basePos: 2, name: "treble clef" },
  bass: { glyph: "\u{1D122}", basePos: 6, name: "bass clef" },
  alto: { glyph: "\u{1D121}", basePos: 4, name: "alto clef" },
};

export function StaffFigure({
  clef,
  columns,
  time,
  label,
}: {
  clef: Clef;
  columns: StaffColumn[];
  time?: [number, number];
  label: string;
}) {
  const gap = 12;
  const bottom = 134;
  const y = (pos: number) => bottom - pos * (gap / 2);
  const startX = time ? 118 : 88;
  const colW = Math.min(88, Math.max(52, (560 - startX) / Math.max(1, columns.length)));
  const w = Math.max(640, startX + columns.length * colW + 40);
  const h = 230;
  const info = clefInfo[clef];

  return (
    <Frame w={w} h={h} label={label}>
      {[0, 2, 4, 6, 8].map((pos) => (
        <line key={pos} x1={20} y1={y(pos)} x2={w - 20} y2={y(pos)} stroke={mist} strokeWidth={1.2} opacity={0.75} />
      ))}
      <line x1={20} y1={y(8)} x2={20} y2={y(0)} stroke={mist} strokeWidth={1.2} opacity={0.75} />
      <text
        x={26}
        y={y(info.basePos) + (clef === "treble" ? 8 : 0)}
        fill={glow}
        fontSize={clef === "treble" ? 64 : 52}
        style={{ fontFamily: musicFont }}
      >
        {info.glyph}
      </text>
      <text x={26} y={h - 36} fill={dim} fontSize={10}>
        {info.name}
      </text>
      {time ? (
        <g fill={mist} fontSize={26} fontWeight={700} style={{ fontFamily: "Georgia, serif" }}>
          <text x={86} y={y(4) - 4} textAnchor="middle">{time[0]}</text>
          <text x={86} y={y(0) - 4} textAnchor="middle">{time[1]}</text>
        </g>
      ) : null}
      {columns.map((column, index) => {
        const x = startX + index * colW + colW / 2 - 10;
        const positions = column.notes.map((note) => note.pos);
        const lowest = Math.min(...positions);
        const highest = Math.max(...positions);
        const average = positions.reduce((sum, pos) => sum + pos, 0) / positions.length;
        const stemUp = average < 4;
        const dur = column.dur ?? "quarter";
        const hollow = dur === "whole" || dur === "half";
        const ledgers: number[] = [];
        for (let pos = -2; pos >= lowest - 0.5; pos -= 2) ledgers.push(pos);
        for (let pos = 10; pos <= highest + 0.5; pos += 2) ledgers.push(pos);
        const stemX = stemUp ? x + 7.5 : x - 7.5;
        const stemFrom = stemUp ? y(lowest) : y(highest);
        const stemTo = stemUp ? y(highest) - 34 : y(lowest) + 34;
        return (
          <g key={index}>
            {ledgers.map((pos) => (
              <line key={pos} x1={x - 14} y1={y(pos)} x2={x + 14} y2={y(pos)} stroke={mist} strokeWidth={1.2} opacity={0.85} />
            ))}
            {column.notes.map((note, noteIndex) => (
              <g key={noteIndex}>
                {note.accidental ? (
                  <text x={x - 24} y={y(note.pos) + 6} textAnchor="middle" fill={glow} fontSize={18} style={{ fontFamily: musicFont }}>
                    {note.accidental === "sharp" ? "♯" : "♭"}
                  </text>
                ) : null}
                <ellipse
                  cx={x}
                  cy={y(note.pos)}
                  rx={8.2}
                  ry={5.8}
                  transform={`rotate(-18 ${x} ${y(note.pos)})`}
                  fill={hollow ? ink : mist}
                  stroke={mist}
                  strokeWidth={hollow ? 2 : 1}
                />
              </g>
            ))}
            {dur !== "whole" ? (
              <>
                <line x1={stemX} y1={stemFrom} x2={stemX} y2={stemTo} stroke={mist} strokeWidth={1.6} />
                {dur === "eighth" ? (
                  <path
                    d={
                      stemUp
                        ? `M${stemX} ${stemTo} q 14 6 8 24`
                        : `M${stemX} ${stemTo} q -14 -6 -8 -24`
                    }
                    fill="none"
                    stroke={mist}
                    strokeWidth={2}
                  />
                ) : null}
              </>
            ) : null}
            {column.barAfter ? (
              <line x1={x + colW / 2 + 4} y1={y(8)} x2={x + colW / 2 + 4} y2={y(0)} stroke={mist} strokeWidth={1.4} />
            ) : null}
            {column.label ? (
              <text x={x} y={h - 14} textAnchor="middle" fill={glow} fontSize={14} fontWeight={600}>
                {column.label}
              </text>
            ) : null}
          </g>
        );
      })}
    </Frame>
  );
}

export function ScaleFigure({ mode, label }: { mode: "major" | "minor"; label: string }) {
  const w = 640;
  const h = 240;
  const names = mode === "major" ? ["C", "D", "E", "F", "G", "A", "B", "C"] : ["A", "B", "C", "D", "E", "F", "G", "A"];
  const steps = mode === "major" ? ["W", "W", "H", "W", "W", "W", "H"] : ["W", "H", "W", "W", "H", "W", "W"];
  const px = (index: number) => 64 + index * 74;
  const py = (index: number) => 150 - index * 10;
  return (
    <Frame w={w} h={h} label={label}>
      <text x={24} y={26} fill={mist} fontSize={13} fontWeight={600}>
        {mode === "major" ? "C major scale" : "A natural minor scale"}: W = whole step, H = half step
      </text>
      {steps.map((step, index) => {
        const half = step === "H";
        const x1 = px(index);
        const x2 = px(index + 1);
        return (
          <g key={index}>
            <path
              d={`M${x1 + 14} ${py(index) - 20} Q${(x1 + x2) / 2} ${py(index) - 52} ${x2 - 14} ${py(index + 1) - 20}`}
              fill="none"
              stroke={half ? amber : dim}
              strokeWidth={2}
            />
            <text x={(x1 + x2) / 2} y={py(index) - 46} textAnchor="middle" fill={half ? glow : mist} fontSize={15} fontWeight={700}>
              {step}
            </text>
          </g>
        );
      })}
      {names.map((name, index) => (
        <g key={index}>
          <circle cx={px(index)} cy={py(index)} r={18} fill={index === 0 || index === 7 ? spruceBright : spruce} stroke={mist} strokeOpacity={0.4} />
          <text x={px(index)} y={py(index) + 6} textAnchor="middle" fill={mist} fontSize={17} fontWeight={700}>
            {name}
          </text>
          <text x={px(index)} y={py(index) + 44} textAnchor="middle" fill={dim} fontSize={12}>
            {index === 7 ? 8 : index + 1}
          </text>
        </g>
      ))}
      <text x={w / 2} y={h - 14} textAnchor="middle" fill={dim} fontSize={11}>
        Numbers are scale degrees. Half steps fall {mode === "major" ? "between 3-4 and 7-8" : "between 2-3 and 5-6"}.
      </text>
    </Frame>
  );
}

export function RhythmFigure({ label }: { label: string }) {
  const w = 640;
  const rows = [
    { name: "Whole note", beats: "4 beats", count: 1, glyph: "𝅝" },
    { name: "Half note", beats: "2 beats", count: 2, glyph: "𝅗𝅥" },
    { name: "Quarter note", beats: "1 beat", count: 4, glyph: "𝅘𝅥" },
    { name: "Eighth note", beats: "½ beat", count: 8, glyph: "𝅘𝅥𝅮" },
    { name: "Sixteenth note", beats: "¼ beat", count: 16, glyph: "𝅘𝅥𝅯" },
  ];
  const left = 150;
  const right = 620;
  const rowH = 44;
  const h = 70 + rows.length * rowH;
  return (
    <Frame w={w} h={h} label={label}>
      {[1, 2, 3, 4].map((beat) => (
        <text key={beat} x={left + ((beat - 0.5) / 4) * (right - left)} y={30} textAnchor="middle" fill={glow} fontSize={13} fontWeight={700}>
          beat {beat}
        </text>
      ))}
      {rows.map((row, rowIndex) => {
        const y = 44 + rowIndex * rowH;
        const cell = (right - left) / row.count;
        return (
          <g key={row.name}>
            <text x={left - 12} y={y + 20} textAnchor="end" fill={mist} fontSize={13} fontWeight={600}>
              {row.name}
            </text>
            <text x={left - 12} y={y + 35} textAnchor="end" fill={dim} fontSize={10}>
              {row.beats}
            </text>
            {Array.from({ length: row.count }, (_, index) => (
              <rect
                key={index}
                x={left + index * cell + 1}
                y={y + 4}
                width={Math.max(1, cell - 2)}
                height={30}
                rx={3}
                fill={index % 2 === 0 ? spruceBright : spruce}
                opacity={0.9}
              />
            ))}
          </g>
        );
      })}
      <text x={w / 2} y={h - 10} textAnchor="middle" fill={dim} fontSize={11}>
        Every row fills the same bar of 4/4. Each note is half as long as the one above it.
      </text>
    </Frame>
  );
}

export function IntervalsFigure({ label }: { label: string }) {
  const w = 640;
  const h = 330;
  const names = ["P1", "m2", "M2", "m3", "M3", "P4", "TT", "P5", "m6", "M6", "m7", "M7", "P8"];
  const notes = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B", "C"];
  const base = 240;
  const step = 45;
  return (
    <Frame w={w} h={h} label={label}>
      <text x={24} y={26} fill={mist} fontSize={13} fontWeight={600}>
        Intervals above C: bar height = half steps (semitones)
      </text>
      {names.map((name, index) => {
        const x = 34 + index * step;
        const barH = 12 + index * 14;
        const color = [0, 5, 7, 12].includes(index) ? amber : index === 6 ? sky : index % 2 === 0 ? spruceBright : spruce;
        return (
          <g key={name}>
            <rect x={x} y={base - barH} width={34} height={barH} rx={3} fill={color} opacity={0.92} />
            <text x={x + 17} y={base - barH - 8} textAnchor="middle" fill={glow} fontSize={12} fontWeight={700}>
              {index}
            </text>
            <text x={x + 17} y={base + 18} textAnchor="middle" fill={mist} fontSize={13} fontWeight={700}>
              {name}
            </text>
            <text x={x + 17} y={base + 36} textAnchor="middle" fill={dim} fontSize={12}>
              {notes[index]}
            </text>
          </g>
        );
      })}
      <text x={w / 2} y={h - 18} textAnchor="middle" fill={dim} fontSize={11}>
        P = perfect (gold), M = major, m = minor, TT = tritone (blue). Numbers above bars count half steps.
      </text>
    </Frame>
  );
}

const majors = ["C", "G", "D", "A", "E", "B", "F♯", "D♭", "A♭", "E♭", "B♭", "F"];
const minors = ["Am", "Em", "Bm", "F♯m", "C♯m", "G♯m", "E♭m", "B♭m", "Fm", "Cm", "Gm", "Dm"];
const accidentals = ["0", "1♯", "2♯", "3♯", "4♯", "5♯", "6♯/6♭", "5♭", "4♭", "3♭", "2♭", "1♭"];

function round(value: number) {
  return Math.round(value * 100) / 100;
}

function wedge(cx: number, cy: number, r1: number, r2: number, a1: number, a2: number) {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const p = (r: number, a: number) =>
    `${round(cx + r * Math.cos(rad(a)))} ${round(cy + r * Math.sin(rad(a)))}`;
  return `M${p(r2, a1)} A${r2} ${r2} 0 0 1 ${p(r2, a2)} L${p(r1, a2)} A${r1} ${r1} 0 0 0 ${p(r1, a1)} Z`;
}

export function CircleFigure({ highlight = [], label }: { highlight?: string[]; label: string }) {
  const size = 480;
  const c = size / 2;
  const at = (r: number, index: number) => {
    const angle = ((-90 + index * 30) * Math.PI) / 180;
    return { x: round(c + r * Math.cos(angle)), y: round(c + r * Math.sin(angle)) };
  };
  return (
    <Frame w={size} h={size} label={label}>
      {majors.map((major, index) => {
        const mid = -90 + index * 30;
        const on = highlight.includes(major);
        const outer = at(188, index);
        const inner = at(128, index);
        const count = at(84, index);
        return (
          <g key={major}>
            <path d={wedge(c, c, 150, 218, mid - 15, mid + 15)} fill={on ? amber : spruce} fillOpacity={on ? 0.55 : 0.28} stroke={line} />
            <path d={wedge(c, c, 106, 150, mid - 15, mid + 15)} fill={on ? amber : spruce} fillOpacity={on ? 0.3 : 0.12} stroke={line} />
            <text x={outer.x} y={outer.y + 7} textAnchor="middle" fill={mist} fontSize={22} fontWeight={700}>
              {major}
            </text>
            <text x={inner.x} y={inner.y + 6} textAnchor="middle" fill={mist} fontSize={17}>
              {minors[index]}
            </text>
            <text x={count.x} y={count.y + 5} textAnchor="middle" fill={glow} fontSize={13}>
              {accidentals[index]}
            </text>
          </g>
        );
      })}
      <text x={c} y={c - 6} textAnchor="middle" fill={mist} fontSize={13} fontWeight={700}>
        Circle of
      </text>
      <text x={c} y={c + 10} textAnchor="middle" fill={mist} fontSize={13} fontWeight={700}>
        fifths
      </text>
    </Frame>
  );
}

const formColors: Record<string, string> = {
  A: spruceBright,
  B: amber,
  C: sky,
};

export function FormFigure({
  rows,
  label,
}: {
  rows: { name: string; sections: FormSection[] }[];
  label: string;
}) {
  const w = 640;
  const rowH = 96;
  const h = 40 + rows.length * rowH;
  const left = 30;
  const span = w - 60;
  return (
    <Frame w={w} h={h} label={label}>
      {rows.map((row, rowIndex) => {
        const total = row.sections.reduce((sum, section) => sum + section.bars, 0);
        const y = 34 + rowIndex * rowH;
        let cursor = left;
        return (
          <g key={row.name}>
            <text x={left} y={y} fill={mist} fontSize={13} fontWeight={600}>
              {row.name}
            </text>
            {row.sections.map((section, index) => {
              const width = (section.bars / total) * span;
              const x = cursor;
              cursor += width;
              const color = formColors[section.label] ?? (section.label.length > 1 ? dim : rose);
              return (
                <g key={index}>
                  <rect x={x + 1} y={y + 10} width={width - 2} height={38} rx={4} fill={color} opacity={0.85} />
                  <text x={x + width / 2} y={y + 35} textAnchor="middle" fill={ink} fontSize={section.label.length > 2 ? 12 : 18} fontWeight={700}>
                    {section.label}
                  </text>
                  <text x={x + width / 2} y={y + 64} textAnchor="middle" fill={dim} fontSize={11}>
                    {section.bars} bars
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </Frame>
  );
}
