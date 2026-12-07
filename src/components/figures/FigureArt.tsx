import {
  HarpFigure,
  HarpPedalsFigure,
  KeyboardFigure,
  PianoPedalsFigure,
  PianoPostureFigure,
  RangeFigure,
} from "@/components/figures/KeyFigures";
import {
  CircleFigure,
  FormFigure,
  IntervalsFigure,
  RhythmFigure,
  ScaleFigure,
  StaffFigure,
} from "@/components/figures/NotationFigures";
import {
  BowFigure,
  FingerboardFigure,
  FretsFigure,
  StringsFigure,
} from "@/components/figures/StringFigures";
import { BreathFigure, VowelsFigure } from "@/components/figures/VoiceFigures";
import type { Figure } from "@/data/figures";

export function FigureArt({ figure }: { figure: Figure }) {
  const label = figure.caption;
  switch (figure.kind) {
    case "strings":
      return <StringsFigure strings={figure.strings} gaps={figure.gaps} label={label} />;
    case "bow":
      return <BowFigure label={label} />;
    case "fingerboard":
      return <FingerboardFigure string={figure.string} dots={figure.dots} label={label} />;
    case "frets":
      return <FretsFigure chords={figure.chords} label={label} />;
    case "keyboard":
      return (
        <KeyboardFigure
          from={figure.from}
          to={figure.to}
          highlights={figure.highlights}
          groups={figure.groups}
          label={label}
        />
      );
    case "pianoposture":
      return <PianoPostureFigure label={label} />;
    case "pianopedals":
      return <PianoPedalsFigure label={label} />;
    case "harp":
      return <HarpFigure label={label} />;
    case "harppedals":
      return <HarpPedalsFigure label={label} />;
    case "range":
      return <RangeFigure items={figure.items} label={label} />;
    case "staff":
      return <StaffFigure clef={figure.clef} columns={figure.columns} time={figure.time} label={label} />;
    case "scale":
      return <ScaleFigure mode={figure.mode} label={label} />;
    case "rhythm":
      return <RhythmFigure label={label} />;
    case "intervals":
      return <IntervalsFigure label={label} />;
    case "circle":
      return <CircleFigure highlight={figure.highlight} label={label} />;
    case "form":
      return <FormFigure rows={figure.rows} label={label} />;
    case "breath":
      return <BreathFigure label={label} />;
    case "vowels":
      return <VowelsFigure label={label} />;
  }
}
