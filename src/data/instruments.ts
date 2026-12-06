import type { Instrument } from "./types";

export const instruments: Instrument[] = [
  {
    id: "violin",
    name: "Violin",
    short: "Vn",
    blurb: "Agility, brilliance, and the repertoire that shaped the modern orchestra.",
    range: "G3–A7",
  },
  {
    id: "viola",
    name: "Viola",
    short: "Va",
    blurb: "Warm middle voice—chamber soul, orchestral glue, and underrated solos.",
    range: "C3–E6",
  },
  {
    id: "cello",
    name: "Cello",
    short: "Vc",
    blurb: "Singing tenor-bass lines, from Bach suites to contemporary commissions.",
    range: "C2–A5",
  },
  {
    id: "bass",
    name: "Double Bass",
    short: "Cb",
    blurb: "Foundation of the section—bow craft, jazz walking, and orchestral power.",
    range: "E1–G4",
  },
  {
    id: "guitar",
    name: "Guitar",
    short: "Gtr",
    blurb: "Classical right-hand clarity, fretted repertoire, and studio technique.",
    range: "E2–E5",
  },
  {
    id: "harp",
    name: "Harp",
    short: "Hp",
    blurb: "Pedal fluency, orchestral colors, and the quiet architecture of resonance.",
    range: "C♭1–G♯7",
  },
  {
    id: "piano",
    name: "Piano",
    short: "Pno",
    blurb: "Touch, pedaling, and the repertoire from the practice room to the recital stage.",
    range: "A0–C8",
  },
  {
    id: "voice",
    name: "Voice",
    short: "Vce",
    blurb: "Breath, resonance, and repertoire from art song to the choir loft.",
    range: "E2–C6",
  },
];

export function getInstrument(id: string) {
  return instruments.find((item) => item.id === id);
}
