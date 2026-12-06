export function HeroVisual() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <div className="drift absolute inset-[-8%] bg-[radial-gradient(circle_at_65%_35%,rgba(95,154,126,0.35),transparent_42%),radial-gradient(circle_at_30%_70%,rgba(201,163,90,0.18),transparent_40%),linear-gradient(120deg,#0b1210,#142019_50%,#0b1210)]" />
      <div className="string-field absolute inset-0 opacity-70" />
      <svg
        className="absolute inset-0 h-full w-full opacity-60"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="stringGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c9a35a" stopOpacity="0" />
            <stop offset="40%" stopColor="#c9a35a" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#5f9a7e" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[180, 260, 340, 420].map((y, index) => (
          <path
            key={y}
            className="pulse-line"
            style={{ animationDelay: `${index * 0.45}s` }}
            d={`M -40 ${y} C 280 ${y - 40}, 520 ${y + 50}, 820 ${y - 10} S 1180 ${y + 30}, 1240 ${y}`}
            fill="none"
            stroke="url(#stringGlow)"
            strokeWidth="1.4"
          />
        ))}
        <circle cx="860" cy="250" r="120" fill="rgba(61,107,88,0.12)" />
        <circle cx="300" cy="520" r="90" fill="rgba(201,163,90,0.08)" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/25" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}
