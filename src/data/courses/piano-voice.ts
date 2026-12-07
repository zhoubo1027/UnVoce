import type { Course } from "@/data/courses/types";

const q = (prompt: string, choices: string[], answer: number) => ({ prompt, choices, answer });

export const pianoCourse: Course = {
  slug: "piano",
  topic: "piano",
  title: "Piano: first year",
  tagline: "Find your way around the keys, sit well, and read both staves.",
  level: "Beginner",
  units: [
    {
      heading: "The pattern of black and white keys",
      body: "The piano has 88 keys, from the lowest A to the highest C. The black keys come in groups of two and three, and that pattern is your map. The white key just to the left of the two black keys is C, and the white key just to the left of the three black keys is F. Once you can find C, you can count up the white keys to find every other note. The C closest to the middle of the keyboard is called middle C.",
      figures: [
        {
          kind: "keyboard",
          from: 60,
          to: 72,
          groups: true,
          highlights: [
            { midi: 60, tone: "amber" },
            { midi: 72, tone: "amber" },
          ],
          caption: "One octave from middle C to the next C. Find C just left of the two black keys.",
        },
      ],
      tryIt: "Find every C on a keyboard by looking for the two-black-key group and pressing the white key on its left.",
    },
    {
      heading: "Sit so your arms are free",
      body: "Sit toward the front of the bench with your feet flat on the floor. Adjust the bench height so your forearms are about level with the keys and your elbows are slightly in front of your body. Keep your back tall but relaxed, and your wrists even with your hands, not drooping or lifted. If your shoulders rise or your wrists ache, stop and reset.",
      figures: [
        {
          kind: "pianoposture",
          caption: "A balanced seat: forearms level with the keys, feet flat, sitting tall.",
        },
      ],
      tryIt: "Sit at the piano with your hands in your lap, then raise them to the keys without lifting your shoulders.",
    },
    {
      heading: "Finger numbers and the C position",
      body: "Piano fingers are numbered 1 to 5 on both hands, with the thumb as 1 and the pinky as 5. Place your right hand so that finger 1 is on middle C, 2 on D, 3 on E, 4 on F, and 5 on G. This is called the C position, and it is where many first pieces begin. Keep your fingers curved, as if holding a small ball, and play with the fingertips.",
      figures: [
        {
          kind: "keyboard",
          from: 60,
          to: 72,
          highlights: [
            { midi: 60, text: "1" },
            { midi: 62, text: "2" },
            { midi: 64, text: "3" },
            { midi: 65, text: "4" },
            { midi: 67, text: "5" },
          ],
          caption: "Right hand in C position. Finger numbers sit on the keys they play.",
        },
      ],
      tryIt: "Play C, D, E, F, G with fingers 1 through 5 and come back down, keeping your hand shape quiet and curved.",
    },
    {
      heading: "Read the grand staff",
      body: "Piano music uses two staves joined together. The treble staff on top is usually played by the right hand, and the bass staff on the bottom by the left. Middle C sits between them. In treble clef it is on a ledger line just below the staff, and in bass clef it is on a ledger line just above. It is the same key either way.",
      figures: [
        {
          kind: "staff",
          clef: "treble",
          columns: [{ notes: [{ pos: -2 }], dur: "whole", label: "Middle C" }],
          caption: "Middle C in treble clef: one ledger line below the staff.",
        },
        {
          kind: "staff",
          clef: "bass",
          columns: [{ notes: [{ pos: 10 }], dur: "whole", label: "Middle C" }],
          caption: "Middle C in bass clef: one ledger line above the staff.",
        },
      ],
      tryIt: "Find middle C on the keyboard, then point to it on each staff.",
    },
    {
      heading: "The pedals",
      body: "A grand piano has three pedals. The right one is the sustain pedal: it lifts all of the dampers so notes keep ringing after you let go. The left is the una corda pedal, which makes the tone softer. The middle is the sostenuto pedal, which holds only the notes that are already down. Most beginner pieces use only the right pedal, pressed and released with the heel on the floor.",
      figures: [
        {
          kind: "pianopedals",
          caption: "Left to right: una corda, sostenuto, sustain.",
        },
        {
          kind: "range",
          items: [{ name: "Piano", low: 21, high: 108, text: "A0 to C8" }],
          caption: "The piano's full 88-key range.",
        },
      ],
      tryIt: "Play a chord, press the right pedal, release the keys, and listen to the sound keep ringing. Release the pedal to stop it.",
    },
  ],
  questions: [
    q("Which key is C?", ["The white key left of the two black keys", "The white key right of the three black keys", "The first black key", "The white key between two black keys"], 0),
    q("In piano fingering, which finger is number 1?", ["The pinky", "The index", "The thumb", "The middle"], 2),
    q("Where does middle C sit in treble clef?", ["On the bottom line", "On a ledger line below the staff", "On the top line", "In the top space"], 1),
    q("What does the right pedal do?", ["Lifts the dampers so notes keep ringing", "Makes the tone quieter", "Mutes the keyboard", "Raises the pitch"], 0),
    q("How high should the bench be?", ["As low as possible", "So forearms are about level with the keys", "So the elbows are above the keys", "So the hands are above the head"], 1),
  ],
};

export const voiceCourse: Course = {
  slug: "voice",
  topic: "voice",
  title: "Voice: first year",
  tagline: "Breath, vowels, and finding your range, with pictures that show how.",
  level: "Beginner",
  units: [
    {
      heading: "Breath comes first",
      body: "Singing is air turned into sound. A low, quiet breath lets the diaphragm, the large muscle under the lungs, move down so the lungs can fill. Your ribs widen and your belly softens. When you sing, keep your ribs open and let the air leave evenly rather than pushing it out. Breathe through your nose and mouth silently, as if you were surprised. A noisy breath is usually a tense one.",
      figures: [
        {
          kind: "breath",
          caption: "Left: the diaphragm lowers on the inhale. Right: ribs stay open as the air flows out.",
        },
      ],
      tryIt: "Place your hands on your lower ribs. Breathe in silently and feel them widen, then hiss softly for eight counts while keeping them wide.",
    },
    {
      heading: "A body ready to sing",
      body: "Stand with your feet about hip width apart and your knees soft, not locked. Let your weight settle evenly through both feet. Keep your chest easy and your shoulders relaxed. Your head sits balanced over your spine, with your jaw loose and your tongue resting forward. Tension in the neck, jaw, or shoulders travels straight into your voice.",
      tryIt: "Roll your shoulders, shake out your jaw, and hum softly before you sing a note.",
    },
    {
      heading: "Pure vowels carry the tone",
      body: "Most of the sound in singing is carried on the vowels. Clear, pure vowels, like the five Italian ones, ee, eh, ah, oh, and oo, give your voice a steady shape. Notice how your mouth changes: ah is tall and open, ee is wide and bright, oo is small and rounded. Keep the vowel clean for as long as the note lasts and add the consonants quickly.",
      figures: [
        {
          kind: "vowels",
          caption: "Five pure vowels and the mouth shapes that go with them.",
        },
      ],
      tryIt: "Sing one comfortable note on ee, eh, ah, oh, oo, keeping the pitch steady while only your mouth shape changes.",
    },
    {
      heading: "Find your voice type",
      body: "Choir singers are grouped by range. Sopranos sing the highest, then altos, then tenors, then basses, who sing the lowest. These are typical ranges, and every voice is a little different. Your voice type is shaped by more than your highest or lowest note. It also depends on where your voice feels comfortable and where its color is strongest. Ask a teacher or a choir director to help you find your place.",
      figures: [
        {
          kind: "range",
          items: [
            { name: "Soprano", low: 60, high: 81, text: "C4 to A5", tone: "amber" },
            { name: "Alto", low: 53, high: 74, text: "F3 to D5", tone: "spruce" },
            { name: "Tenor", low: 48, high: 69, text: "C3 to A4", tone: "amber" },
            { name: "Bass", low: 40, high: 64, text: "E2 to E4", tone: "spruce" },
          ],
          caption: "Typical choral ranges for the four voice types.",
        },
      ],
      tryIt: "Hum a comfortable note and slide gently up and down. Notice where it feels easy and where it starts to strain.",
    },
    {
      heading: "Sing the scale with solfège",
      body: "Solfège gives each note of the major scale a syllable: do, re, mi, fa, sol, la, ti, do. It helps you hear how the notes relate to each other, no matter what key you are in. The starting note, do, can be any pitch. Here it is C, written on a ledger line below the treble staff.",
      figures: [
        {
          kind: "staff",
          clef: "treble",
          columns: [
            { notes: [{ pos: -2 }], label: "Do" },
            { notes: [{ pos: -1 }], label: "Re" },
            { notes: [{ pos: 0 }], label: "Mi" },
            { notes: [{ pos: 1 }], label: "Fa" },
            { notes: [{ pos: 2 }], label: "Sol" },
            { notes: [{ pos: 3 }], label: "La" },
            { notes: [{ pos: 4 }], label: "Ti" },
            { notes: [{ pos: 5 }], label: "Do" },
          ],
          caption: "The C major scale with solfège syllables.",
        },
      ],
      tryIt: "Sing do, re, mi, fa, sol, la, ti, do up and back down. Keep each pitch steady and the vowel clean.",
    },
  ],
  questions: [
    q("What moves down when you take a low breath?", ["The diaphragm", "The collarbone", "The tongue", "The nose"], 0),
    q("Which vowel is tall and open?", ["ee", "oo", "ah", "ih"], 2),
    q("Which voice type sings the highest?", ["Bass", "Tenor", "Alto", "Soprano"], 3),
    q("What is the fifth syllable of the solfège scale?", ["Re", "Fa", "Sol", "La"], 2),
    q("Where does tension in the neck or jaw end up?", ["In the sound of your voice", "Nowhere", "Only in your hands", "In the piano"], 0),
  ],
};
