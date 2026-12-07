import type { Course } from "@/data/courses/types";

const q = (prompt: string, choices: string[], answer: number) => ({ prompt, choices, answer });

export const guitarCourse: Course = {
  slug: "guitar",
  topic: "guitar",
  title: "Guitar: first year",
  tagline: "Six strings, four chords, and a clear way to read a chord diagram.",
  level: "Beginner",
  units: [
    {
      heading: "Six strings",
      body: "A standard guitar has six strings. From the lowest, thickest string to the highest, thinnest string they are E, A, D, G, B, E. Most neighbors are a perfect fourth apart. The one exception is between G and B, which is a major third. A popular memory aid is Eddie Ate Dynamite, Good Bye Eddie. Tune each string with a tuner, starting with the low E.",
      figures: [
        {
          kind: "strings",
          strings: [
            { name: "E", pitch: "E2" },
            { name: "A", pitch: "A2" },
            { name: "D", pitch: "D3" },
            { name: "G", pitch: "G3" },
            { name: "B", pitch: "B3" },
            { name: "E", pitch: "E4" },
          ],
          gaps: ["4th", "4th", "4th", "3rd", "4th"],
          caption: "Standard tuning, low to high. Notice the one major third between G and B.",
        },
      ],
      tryIt: "Pluck each open string from low to high and say the mnemonic out loud as you go.",
    },
    {
      heading: "Hold the guitar, relax the hands",
      body: "Sit with the guitar resting on your leg and the body held close to your torso. Keep your fretting thumb behind the neck, roughly opposite your index and middle fingers. Press with the fingertips just behind the fret wire, not on top of it. Your picking hand rests over the sound hole and your wrist stays loose. If your hand cramps, take a break and shake it out.",
      tryIt: "Press one string at the third fret with your fingertip and pluck it. If it buzzes, move your fingertip closer to the fret wire.",
    },
    {
      heading: "Read a chord diagram",
      body: "A chord diagram is a picture of the neck as you look at it head-on. The vertical lines are the strings, with the low E on the left. The horizontal lines are the frets. A dot shows where a finger goes, and the number inside tells you which finger. A circle above a string means play it open. An X means do not play that string. Strum only the strings that are not marked X.",
      figures: [
        {
          kind: "frets",
          chords: [
            { name: "Em", frets: [0, 2, 2, 0, 0, 0], fingers: [null, 2, 3, null, null, null] },
            { name: "Am", frets: [null, 0, 2, 2, 1, 0], fingers: [null, null, 2, 3, 1, null] },
          ],
          caption: "Two of the easiest chords to start: E minor and A minor.",
        },
      ],
      tryIt: "Form Em with just two fingers. Strum slowly and fix any string that buzzes or is muted.",
    },
    {
      heading: "Four chords, one hundred songs",
      body: "G, Em, C, and D are four of the most common chords in popular music. They fit together in the key of G major, and playing them in order is a classic chord progression. Change chords on the beat, even if you have to slow the tempo way down. Look ahead to the next chord shape while you are still strumming the last.",
      figures: [
        {
          kind: "frets",
          chords: [
            { name: "G", frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, null, null, null, 3] },
            { name: "Em", frets: [0, 2, 2, 0, 0, 0], fingers: [null, 2, 3, null, null, null] },
            { name: "C", frets: [null, 3, 2, 0, 1, 0], fingers: [null, 3, 2, null, 1, null] },
            { name: "D", frets: [null, null, 0, 2, 3, 2], fingers: [null, null, null, 1, 3, 2] },
          ],
          caption: "G, Em, C, and D. Play them one bar each, strumming four times per bar.",
        },
      ],
      tryIt: "Play G, Em, C, D with four slow strums each. Keep the beat steady even if you pause between chords.",
    },
    {
      heading: "Reading guitar music",
      body: "Guitar music is written in treble clef, but it sounds an octave lower than written. This keeps the notes on the staff. The open strings, written in treble clef, run from a low E far below the staff up to a high E in the top space. Classical guitarists read standard notation, while many others use chord charts or tablature.",
      figures: [
        {
          kind: "staff",
          clef: "treble",
          columns: [
            { notes: [{ pos: -7 }], dur: "whole", label: "E" },
            { notes: [{ pos: -4 }], dur: "whole", label: "A" },
            { notes: [{ pos: -1 }], dur: "whole", label: "D" },
            { notes: [{ pos: 2 }], dur: "whole", label: "G" },
            { notes: [{ pos: 4 }], dur: "whole", label: "B" },
            { notes: [{ pos: 7 }], dur: "whole", label: "E" },
          ],
          caption: "The open strings as written in treble clef. They sound an octave lower.",
        },
        {
          kind: "range",
          items: [{ name: "Guitar", low: 40, high: 76, text: "E2 to E5" }],
          caption: "The guitar's range on the piano keyboard (sounding pitch).",
        },
      ],
      tryIt: "Pick one open string and find its note on the staff above.",
    },
  ],
  questions: [
    q("What is standard guitar tuning from low to high?", ["A, D, G, C, E, A", "E, A, D, G, B, E", "E, B, G, D, A, E", "D, A, D, G, B, E"], 1),
    q("Which pair of neighboring strings is a major third apart?", ["E and A", "A and D", "G and B", "B and E"], 2),
    q("What does an X above a string on a chord diagram mean?", ["Play it open", "Use finger 1", "Do not play that string", "Play it twice"], 2),
    q("Where is the low E string on a chord diagram?", ["On the left", "On the right", "In the middle", "On top"], 0),
    q("How does guitar music sound compared with how it is written?", ["An octave lower", "An octave higher", "A fifth higher", "Exactly as written"], 0),
  ],
};

export const harpCourse: Course = {
  slug: "harp",
  topic: "harp",
  title: "Harp: first year",
  tagline: "Colored strings, seven pedals, and the shape of the hand.",
  level: "Beginner",
  units: [
    {
      heading: "Find your way around the strings",
      body: "A concert harp has a string for every note of the C major scale, in every octave. There are no extra strings for sharps and flats. To help you find your place, every C string is red and every F string is black or dark blue. Count up or down from the colored strings to find any other note. There are seven different letters, A through G, repeating from low to high.",
      figures: [
        {
          kind: "harp",
          caption: "Part of the harp. C strings are red and F strings are dark, so you can always find your place.",
        },
      ],
      tryIt: "Pluck each red string and say C, then each dark string and say F.",
    },
    {
      heading: "Seven pedals change the pitch",
      body: "Seven pedals at the base of the harp change the pitch of every string with the same letter. The left foot controls D, C, and B. The right foot controls E, F, G, and A. Each pedal has three positions. Up lowers the pitch to flat, the middle position is natural, and down raises the pitch to sharp. One pedal move changes that letter in every octave at once.",
      figures: [
        {
          kind: "harppedals",
          caption: "The seven pedals, grouped by foot. Up is flat, middle is natural, down is sharp.",
        },
      ],
      tryIt: "Move your F pedal from natural to sharp and back. Listen for the pitch of every F string changing together.",
    },
    {
      heading: "Sit and shape the hand",
      body: "Sit on the front of the bench with your back straight. The harp leans back against your right shoulder, and you balance it so your arms stay free. Harpists number their fingers 1 through 4, with the thumb as 1. The pinkies are not used. Curve your fingers and pluck with the pads, closing each finger into the palm and keeping your hands rounded as if holding a small ball.",
      tryIt: "Hold your hands out as if holding a ball. Pluck a string with each finger and close it softly into your palm.",
    },
    {
      heading: "Read harp music",
      body: "Harp music is written on two staves, like piano music, with treble clef on top and bass clef below. With all seven pedals in the natural position, the harp plays the notes of a C major scale. When a piece has accidentals or changes key, the harpist moves pedals between notes. Harp parts often include pedal diagrams that show where each pedal should be.",
      figures: [
        {
          kind: "staff",
          clef: "treble",
          columns: [
            { notes: [{ pos: -2 }], label: "C" },
            { notes: [{ pos: -1 }], label: "D" },
            { notes: [{ pos: 0 }], label: "E" },
            { notes: [{ pos: 1 }], label: "F" },
            { notes: [{ pos: 2 }], label: "G" },
            { notes: [{ pos: 3 }], label: "A" },
            { notes: [{ pos: 4 }], label: "B" },
            { notes: [{ pos: 5 }], label: "C" },
          ],
          caption: "With every pedal natural, the strings spell a C major scale.",
        },
      ],
      tryIt: "Play the scale shown above slowly, one string at a time, with your pedals all in the middle position.",
    },
    {
      heading: "Glissandi and range",
      body: "The harp has a wide range, from the lowest bass strings to the highest shimmering notes. A glissando, a quick sweep across many strings, is one of the harp's most famous sounds. Whatever pedals are set when you start, the glissando plays the notes of that scale. Set the pedals first and the sweep will be beautiful.",
      figures: [
        {
          kind: "range",
          items: [{ name: "Concert harp", low: 23, high: 104, text: "C♭1 to G♯7" }],
          caption: "The concert harp's range on the piano keyboard.",
        },
      ],
      tryIt: "Set all pedals to natural and slide one finger across the strings from low to high.",
    },
  ],
  questions: [
    q("Which strings on a harp are red?", ["F strings", "C strings", "G strings", "A strings"], 1),
    q("How many pedals does a concert harp have?", ["Three", "Four", "Seven", "Twelve"], 2),
    q("Which pedals does the left foot control?", ["E, F, G, A", "D, C, B", "C, D, E", "A, B, C"], 1),
    q("What does the middle pedal position do?", ["Plays natural", "Plays sharp", "Plays flat", "Mutes the string"], 0),
    q("Which fingers do harpists use?", ["All five", "Only the thumb", "Thumb and three fingers, not the pinky", "Only the index"], 2),
  ],
};
