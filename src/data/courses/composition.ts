import type { Course } from "@/data/courses/types";

const q = (prompt: string, choices: string[], answer: number) => ({ prompt, choices, answer });

export const compositionCourse: Course = {
  slug: "composition",
  topic: "composition",
  title: "Musical composition",
  tagline: "From a four-note idea to a finished piece: notes, rhythm, scales, melody, harmony, and form.",
  level: "All instruments",
  units: [
    {
      heading: "Put a musical idea on the staff",
      body: "Composing starts with a small idea you can hear. Write it down so you can work with it. A staff has five lines and four spaces, and each position is a pitch. A clef tells you which pitch each line is. The shape of the notes tells you how long each lasts. Start with a motif of three to five notes, a tiny idea you will repeat and change throughout your piece.",
      figures: [
        {
          kind: "staff",
          clef: "treble",
          time: [4, 4],
          columns: [
            { notes: [{ pos: -2 }], label: "C" },
            { notes: [{ pos: -1 }], label: "D" },
            { notes: [{ pos: 0 }], label: "E" },
            { notes: [{ pos: -2 }], label: "C", barAfter: true },
            { notes: [{ pos: 0 }], label: "E" },
            { notes: [{ pos: 1 }], label: "F" },
            { notes: [{ pos: 2 }], dur: "half", label: "G" },
          ],
          caption: "A short motif in C major: C D E C, then E F G. Read it left to right.",
        },
      ],
      tryIt: "Hum a short tune, then write it on paper with the staff. Do not worry about getting it perfect.",
    },
    {
      heading: "Rhythm and meter",
      body: "Rhythm is how long each note lasts. Meter is how beats are grouped. A time signature of 4/4 means four beats per bar, with a quarter note getting one beat. Every note value is half the length of the one above it: a whole note lasts four beats, a half note two, a quarter note one, an eighth note half a beat. A good melody mixes long and short notes so the ear has something to follow.",
      figures: [
        {
          kind: "rhythm",
          caption: "How common note values divide one bar of 4/4.",
        },
      ],
      tryIt: "Clap the rhythm of your motif while counting 1, 2, 3, 4. Then change one note to be longer or shorter.",
    },
    {
      heading: "Scales and keys",
      body: "Most melodies use the notes of one scale. A major scale follows the pattern whole, whole, half, whole, whole, whole, half. A natural minor scale follows whole, half, whole, whole, half, whole, whole. Major tends to sound bright and minor darker. A key is the home scale of a piece, and the first note of the scale is the home note. Melodies often feel finished when they return to it.",
      figures: [
        { kind: "scale", mode: "major", caption: "The major scale pattern, shown on C." },
        { kind: "scale", mode: "minor", caption: "The natural minor scale pattern, shown on A." },
      ],
      tryIt: "Play your motif using only the white keys starting on C, then try starting on A and hear how the mood changes.",
    },
    {
      heading: "Intervals and melody",
      body: "An interval is the distance between two notes. Notes next to each other in a scale are a step. A larger jump is a leap. Most melodies move mostly by steps with a few leaps for drama, and a leap is often answered by stepping back the other way. Each interval has its own color: perfect intervals sound open, major intervals sound bright, and minor intervals sound darker.",
      figures: [
        { kind: "intervals", caption: "Intervals above C and the number of half steps in each." },
        {
          kind: "staff",
          clef: "treble",
          columns: [
            { notes: [{ pos: -2 }], label: "C" },
            { notes: [{ pos: -2 }], label: "C" },
            { notes: [{ pos: 2 }], label: "G" },
            { notes: [{ pos: 2 }], label: "G" },
            { notes: [{ pos: 3 }], label: "A" },
            { notes: [{ pos: 3 }], label: "A" },
            { notes: [{ pos: 2 }], dur: "half", label: "G" },
          ],
          caption: "A familiar tune: a leap up a fifth (C to G), then a step (G to A).",
        },
      ],
      tryIt: "Look at your motif and mark every step and every leap. Try changing one leap into a step, or one step into a leap.",
    },
    {
      heading: "Chords and harmony",
      body: "A chord is three or more notes played together. The simplest chord is a triad, built by stacking thirds: the root, the note two scale steps above it, and the note two steps above that. In the key of C, the triads on C, F, and G are the main building blocks. They are called I, IV, and V. Moving from V back to I creates a strong feeling of arrival. The circle of fifths shows how keys relate to each other.",
      figures: [
        {
          kind: "staff",
          clef: "treble",
          columns: [
            { notes: [{ pos: -2 }, { pos: 0 }, { pos: 2 }], dur: "whole", label: "C (I)" },
            { notes: [{ pos: 1 }, { pos: 3 }, { pos: 5 }], dur: "whole", label: "F (IV)" },
            { notes: [{ pos: 2 }, { pos: 4 }, { pos: 6 }], dur: "whole", label: "G (V)" },
            { notes: [{ pos: -2 }, { pos: 0 }, { pos: 2 }], dur: "whole", label: "C (I)" },
          ],
          caption: "Triads stacked in thirds: C major, F major, G major, and back to C.",
        },
        {
          kind: "circle",
          highlight: ["C", "G", "F"],
          caption: "The circle of fifths. C, its neighbor G, and its neighbor F are the closest relatives.",
        },
      ],
      tryIt: "Play C, F, G, C on any instrument. Then play your motif over each chord and notice which notes fit.",
    },
    {
      heading: "Form: give the piece a shape",
      body: "Form is the overall plan of a piece. Repeat an idea so listeners recognize it, contrast it so they stay interested, and return to it so it feels complete. Letters label sections: A is the first idea, B is something different. A B A is statement, contrast, return. Songs often use verse and chorus. Short pieces often use A A B A. Decide your form before you write the details.",
      figures: [
        {
          kind: "form",
          rows: [
            { name: "A B A", sections: [{ label: "A", bars: 8 }, { label: "B", bars: 8 }, { label: "A", bars: 8 }] },
            { name: "A A B A", sections: [{ label: "A", bars: 8 }, { label: "A", bars: 8 }, { label: "B", bars: 8 }, { label: "A", bars: 8 }] },
            {
              name: "Verse and chorus",
              sections: [
                { label: "Intro", bars: 4 },
                { label: "Verse", bars: 8 },
                { label: "Chorus", bars: 8 },
                { label: "Verse", bars: 8 },
                { label: "Chorus", bars: 8 },
              ],
            },
          ],
          caption: "Three common forms, shown as blocks of bars.",
        },
      ],
      tryIt: "Pick one of these forms and write a plan: how many bars in each section and what each one should feel like.",
    },
    {
      heading: "Write for a real instrument",
      body: "Every instrument has a range, the lowest and highest notes it can play. Keep your notes inside it. Think about how the player makes the sound: a violinist needs room to change bows, a singer needs places to breathe, and a pianist has only ten fingers. Use open strings, comfortable keys, and natural phrasing. When your piece is done, give it to a player and ask what felt good and what felt awkward.",
      figures: [
        {
          kind: "range",
          items: [
            { name: "Violin", low: 55, high: 105, text: "G3 to A7", tone: "amber" },
            { name: "Viola", low: 48, high: 88, text: "C3 to E6", tone: "spruce" },
            { name: "Cello", low: 36, high: 81, text: "C2 to A5", tone: "amber" },
            { name: "Double bass", low: 28, high: 67, text: "E1 to G4", tone: "spruce" },
            { name: "Guitar", low: 40, high: 76, text: "E2 to E5", tone: "amber" },
            { name: "Harp", low: 23, high: 104, text: "C♭1 to G♯7", tone: "spruce" },
            { name: "Piano", low: 21, high: 108, text: "A0 to C8", tone: "amber" },
            { name: "Voice", low: 40, high: 84, text: "E2 to C6", tone: "spruce" },
          ],
          caption: "Typical ranges of the instruments on UnVoce, side by side.",
        },
      ],
      tryIt: "Write an eight-bar melody for one instrument in this course. Check every note against its range, then share it.",
    },
  ],
  questions: [
    q("What does the time signature 4/4 tell you?", ["Four beats per bar, a quarter note gets the beat", "Four bars per line", "Four notes per chord", "Play four times"], 0),
    q("How many beats does a half note last in 4/4?", ["One", "Two", "Three", "Four"], 1),
    q("What is the step pattern of a major scale?", ["W H W W H W W", "W W H W W W H", "H H W W W W H", "W W W H W W H"], 1),
    q("Which interval is C up to G?", ["A third", "A fourth", "A perfect fifth", "An octave"], 2),
    q("Which notes make a C major triad?", ["C, D, E", "C, E, G", "C, F, A", "D, F, A"], 1),
    q("What does A B A form describe?", ["Statement, contrast, return", "Three different songs", "Three repeats of the same idea", "Only a slow ending"], 0),
  ],
  closing: { label: "Share your piece", href: "/share" },
};
