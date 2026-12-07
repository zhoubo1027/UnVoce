export type Clef = "treble" | "bass" | "alto";

export type StaffNote = {
  /** Steps above the bottom staff line: 0 = bottom line, 1 = first space, 8 = top line. */
  pos: number;
  accidental?: "sharp" | "flat";
};

export type StaffColumn = {
  notes: StaffNote[];
  dur?: "whole" | "half" | "quarter" | "eighth";
  /** Small label under the staff (note name, syllable, chord name). */
  label?: string;
  barAfter?: boolean;
};

export type KeyHighlight = {
  midi: number;
  text?: string;
  tone?: "amber" | "spruce";
};

export type RangeItem = {
  name: string;
  low: number;
  high: number;
  text: string;
  tone?: "amber" | "spruce";
};

export type FormSection = { label: string; bars: number };

export type FretChord = {
  name: string;
  /** Low E to high E. null = muted string, 0 = open. */
  frets: (number | null)[];
  /** Finger number for each string, or null. */
  fingers: (number | null)[];
};

export type FingerDot = { finger: number; semitones: number; note: string };

export type Figure =
  | {
      kind: "strings";
      strings: { name: string; pitch: string }[];
      gaps?: string[];
      caption: string;
    }
  | { kind: "bow"; caption: string }
  | { kind: "fingerboard"; string: string; dots: FingerDot[]; caption: string }
  | { kind: "frets"; chords: FretChord[]; caption: string }
  | {
      kind: "keyboard";
      from: number;
      to: number;
      highlights?: KeyHighlight[];
      groups?: boolean;
      caption: string;
    }
  | { kind: "pianoposture"; caption: string }
  | { kind: "pianopedals"; caption: string }
  | { kind: "harp"; caption: string }
  | { kind: "harppedals"; caption: string }
  | { kind: "range"; items: RangeItem[]; caption: string }
  | { kind: "staff"; clef: Clef; columns: StaffColumn[]; time?: [number, number]; caption: string }
  | { kind: "scale"; mode: "major" | "minor"; caption: string }
  | { kind: "rhythm"; caption: string }
  | { kind: "intervals"; caption: string }
  | { kind: "circle"; highlight?: string[]; caption: string }
  | { kind: "form"; rows: { name: string; sections: FormSection[] }[]; caption: string }
  | { kind: "breath"; caption: string }
  | { kind: "vowels"; caption: string };
