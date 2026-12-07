import { Frame } from "@/components/figures/Frame";
import { amber, dim, glow, ink, line, mist, rose, sky } from "@/components/figures/theme";

function Torso({ cx, inhale }: { cx: number; inhale: boolean }) {
  const lungRy = inhale ? 66 : 50;
  const lungRx = inhale ? 34 : 29;
  const domeY = inhale ? 224 : 196;
  const bellyOut = inhale ? 14 : 0;
  return (
    <g>
      <path
        d={`M${cx - 74} 70 Q${cx - 80} 150 ${cx - 70 - bellyOut / 2} 250 L${cx + 70 + bellyOut / 2} 250 Q${cx + 80} 150 ${cx + 74} 70 Q${cx} 40 ${cx - 74} 70 Z`}
        fill={ink}
        stroke={mist}
        strokeOpacity={0.5}
        strokeWidth={2}
      />
      <circle cx={cx} cy={34} r={22} fill="none" stroke={mist} strokeOpacity={0.6} strokeWidth={2} />
      <ellipse cx={cx - 34} cy={140} rx={lungRx} ry={lungRy} fill={sky} fillOpacity={0.35} stroke={sky} />
      <ellipse cx={cx + 34} cy={140} rx={lungRx} ry={lungRy} fill={sky} fillOpacity={0.35} stroke={sky} />
      <path d={`M${cx - 66} ${domeY + 30} Q${cx} ${domeY - (inhale ? 6 : 30)} ${cx + 66} ${domeY + 30}`} fill="none" stroke={amber} strokeWidth={4} strokeLinecap="round" />
      {inhale ? (
        <g stroke={glow} strokeWidth={2.4} fill="none" strokeLinecap="round">
          <path d={`M${cx - 80} 130 h-22 m6 -6 l-6 6 l6 6`} />
          <path d={`M${cx + 80} 130 h22 m-6 -6 l6 6 l-6 6`} />
          <path d={`M${cx} 262 v18 m-6 -6 l6 6 l6 -6`} />
        </g>
      ) : (
        <g stroke={rose} strokeWidth={2.4} fill="none" strokeLinecap="round">
          <path d={`M${cx - 104} 130 h22 m-6 -6 l6 6 l-6 6`} />
          <path d={`M${cx + 104} 130 h-22 m6 -6 l-6 6 l6 6`} />
          <path d={`M${cx} 22 v-12 m-5 5 l5 -5 l5 5`} />
        </g>
      )}
    </g>
  );
}

export function BreathFigure({ label }: { label: string }) {
  const w = 640;
  const h = 360;
  return (
    <Frame w={w} h={h} label={label}>
      <Torso cx={170} inhale />
      <Torso cx={470} inhale={false} />
      <text x={170} y={308} textAnchor="middle" fill={glow} fontSize={15} fontWeight={700}>
        Inhale
      </text>
      <text x={170} y={328} textAnchor="middle" fill={dim} fontSize={11}>
        Diaphragm lowers, ribs widen, belly softens
      </text>
      <text x={470} y={308} textAnchor="middle" fill={glow} fontSize={15} fontWeight={700}>
        Sing out
      </text>
      <text x={470} y={328} textAnchor="middle" fill={dim} fontSize={11}>
        Ribs stay open, air flows out evenly
      </text>
      <g>
        <ellipse cx={304} cy={150} rx={8} ry={5} fill={sky} fillOpacity={0.35} stroke={sky} />
        <text x={316} y={154} fill={dim} fontSize={10}>lungs</text>
        <line x1={296} y1={174} x2={312} y2={174} stroke={amber} strokeWidth={4} strokeLinecap="round" />
        <text x={316} y={178} fill={dim} fontSize={10}>diaphragm</text>
      </g>
    </Frame>
  );
}

export function VowelsFigure({ label }: { label: string }) {
  const w = 640;
  const h = 250;
  const vowels = [
    { sound: "ee", word: "see", rx: 40, ry: 8, round: false },
    { sound: "eh", word: "bed", rx: 32, ry: 16, round: false },
    { sound: "ah", word: "father", rx: 28, ry: 30, round: false },
    { sound: "oh", word: "go", rx: 20, ry: 24, round: true },
    { sound: "oo", word: "moon", rx: 13, ry: 13, round: true },
  ];
  return (
    <Frame w={w} h={h} label={label}>
      {vowels.map((vowel, index) => {
        const cx = 70 + index * 125;
        const cy = 100;
        return (
          <g key={vowel.sound}>
            <circle cx={cx} cy={cy} r={54} fill="none" stroke={line} />
            <ellipse cx={cx} cy={cy} rx={vowel.rx} ry={vowel.ry} fill="#050807" stroke={vowel.round ? glow : amber} strokeWidth={4} />
            <path d={`M${cx - vowel.rx * 0.6} ${cy + vowel.ry * 0.5} Q${cx} ${cy + vowel.ry * (vowel.sound === "ee" ? 0.1 : 0.7)} ${cx + vowel.rx * 0.6} ${cy + vowel.ry * 0.5}`} stroke={rose} strokeWidth={3} fill="none" opacity={vowel.ry > 12 ? 0.9 : 0} />
            <text x={cx} y={186} textAnchor="middle" fill={mist} fontSize={22} fontWeight={700}>
              {vowel.sound}
            </text>
            <text x={cx} y={206} textAnchor="middle" fill={dim} fontSize={12}>
              as in “{vowel.word}”
            </text>
          </g>
        );
      })}
      <text x={w / 2} y={28} textAnchor="middle" fill={dim} fontSize={12}>
        Mouth shapes, front view: tall and open for ah, small and rounded for oo
      </text>
    </Frame>
  );
}
