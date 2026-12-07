export const ink = "#0b1210";
export const inkSoft = "#15201c";
export const panel = "#18241f";
export const mist = "#d7e0db";
export const dim = "#9aada3";
export const spruce = "#3d6b58";
export const spruceBright = "#5f9a7e";
export const amber = "#c9a35a";
export const glow = "#e0c07a";
export const rose = "#d9806f";
export const sky = "#7ea8d9";
export const line = "rgba(215,224,219,0.22)";

export const fontStack = "var(--font-figtree), system-ui, sans-serif";
export const musicFont = "'Noto Music', 'Segoe UI Symbol', 'Apple Symbols', 'Bravura Text', serif";

export const noteNames = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"];

export function isBlack(midi: number) {
  return [1, 3, 6, 8, 10].includes(midi % 12);
}

export function midiName(midi: number) {
  return `${noteNames[midi % 12]}${Math.floor(midi / 12) - 1}`;
}
