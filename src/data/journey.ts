export const PASS_PERCENT = 70;

export type JourneyQuestion = {
  prompt: string;
  choices: string[];
  answer: number;
};

export type JourneyLevel = {
  slug: string;
  title: string;
  skill: string;
  lessons: { heading: string; body: string }[];
  questions: JourneyQuestion[];
};

export const levels: JourneyLevel[] = [
  {
    slug: "open-strings",
    title: "Open strings",
    skill: "Name the open strings and hear where pitch comes from.",
    lessons: [
      {
        heading: "A string is a pitch",
        body: "An open string sounds when it is bowed or plucked and nothing is stopping it. Its pitch comes from length, thickness, and tension. A shorter, thinner, or tighter string sounds higher. The instrument's body does not choose the pitch. It amplifies the vibration the string already made.",
      },
      {
        heading: "The violin family",
        body: "Violin, low to high: G, D, A, E. Viola sits a fifth lower: C, G, D, A. Cello uses those same letters an octave below the viola: C, G, D, A. Orchestral double bass is tuned in fourths, low to high: E, A, D, G. Say them from the lowest string every time you pick up the instrument.",
      },
      {
        heading: "Guitar and harp",
        body: "Standard guitar tuning, low to high, is E, A, D, G, B, E. A concert harp is not tuned in fifths or fourths. It has one string for each letter of the scale, and the pedals set that letter to flat, natural, or sharp across the octaves.",
      },
    ],
    questions: [
      {
        prompt: "What are the violin's open strings from lowest to highest?",
        choices: ["C, G, D, A", "G, D, A, E", "E, A, D, G", "E, A, D, G, B, E"],
        answer: 1,
      },
      {
        prompt: "What is the viola's lowest open string?",
        choices: ["G", "C", "D", "E"],
        answer: 1,
      },
      {
        prompt: "How is the orchestral double bass tuned, from lowest to highest?",
        choices: ["G, D, A, E", "C, G, D, A", "E, A, D, G", "E, A, D, G, B, E"],
        answer: 2,
      },
      {
        prompt: "What sets the pitch of an open string?",
        choices: [
          "How hard the body of the instrument is",
          "Its length, thickness, and tension",
          "The color of the bow hair",
          "The clef printed on the part",
        ],
        answer: 1,
      },
      {
        prompt: "What do the pedals on a concert harp do?",
        choices: [
          "Tune each letter to flat, natural, or sharp",
          "Change the bow's contact point",
          "Add a fifth string in the middle",
          "Shift the harp into bass clef",
        ],
        answer: 0,
      },
    ],
  },
  {
    slug: "the-staff",
    title: "Clefs and the staff",
    skill: "Find a note by its clef before you worry about the finger.",
    lessons: [
      {
        heading: "Five lines",
        body: "A staff has five lines and four spaces. A note's place on the staff names the pitch, but only after you know the clef. The same line can be a different note when the clef changes. Read the clef first, every time.",
      },
      {
        heading: "Treble, alto, and bass",
        body: "Violin, guitar, and most harp writing use the treble clef. Viola's everyday clef is alto: middle C sits on the middle line. Cello and double bass primarily read bass clef. Cello players meet tenor clef later, when the music climbs, but bass clef is home.",
      },
      {
        heading: "The bass sounds lower",
        body: "Double bass parts are written an octave higher than they sound, so the notes stay on the staff. When you see a bass-clef note in an orchestral bass part, the pitch you play is an octave lower than a cello would play on that same written note.",
      },
    ],
    questions: [
      {
        prompt: "How many lines are on a standard staff?",
        choices: ["Four", "Five", "Six", "Seven"],
        answer: 1,
      },
      {
        prompt: "Which clef does the viola use day to day?",
        choices: ["Treble", "Tenor", "Alto", "Bass"],
        answer: 2,
      },
      {
        prompt: "Where is middle C in the alto clef?",
        choices: ["The space below the staff", "The middle line", "The top line", "The bottom line"],
        answer: 1,
      },
      {
        prompt: "Which clef is home for cello and orchestral bass?",
        choices: ["Treble", "Alto", "Soprano", "Bass"],
        answer: 3,
      },
      {
        prompt: "How does a written orchestral bass note sound?",
        choices: [
          "Exactly as written, like the cello",
          "An octave higher than written",
          "An octave lower than written",
          "A fifth lower than written",
        ],
        answer: 2,
      },
    ],
  },
  {
    slug: "pulse",
    title: "Pulse and rhythm",
    skill: "Keep the beat, then place notes and rests inside it.",
    lessons: [
      {
        heading: "The beat comes first",
        body: "Rhythm is how sound and silence share time. The beat is the steady pulse underneath. Before a passage gets fast, you should be able to tap the pulse while you say the rhythm. If the pulse wobbles, the notes will too.",
      },
      {
        heading: "Note values in 4/4",
        body: "The top number of a time signature is how many beats are in a measure. The bottom number says which note value gets one beat. In 4/4, a quarter note is one beat, an eighth note is half a beat, a half note is two beats, and a whole note is four. Two eighth notes fill the same time as one quarter note.",
      },
      {
        heading: "Rests count",
        body: "A rest is silence with a length. It gets the same count as the note it replaces. Skipping a rest makes the next entrance early. Count the rest out loud until your body trusts the silence.",
      },
    ],
    questions: [
      {
        prompt: "In 4/4, how many beats does a quarter note get?",
        choices: ["Half a beat", "One beat", "Two beats", "Four beats"],
        answer: 1,
      },
      {
        prompt: "Two eighth notes take the same time as which note?",
        choices: ["A whole note", "A half note", "A quarter note", "A sixteenth note"],
        answer: 2,
      },
      {
        prompt: "What does a rest tell you to do?",
        choices: [
          "Play softer for that beat",
          "Hold the previous note",
          "Be silent for a counted length of time",
          "Skip ahead to the next measure",
        ],
        answer: 2,
      },
      {
        prompt: "In 4/4, how long is a half note?",
        choices: ["Half a beat", "One beat", "Two beats", "Four beats"],
        answer: 2,
      },
      {
        prompt: "What does the top number of 3/4 tell you?",
        choices: [
          "There are three beats in each measure",
          "The quarter note gets three beats",
          "There are three lines on the staff",
          "The piece is in a major key",
        ],
        answer: 0,
      },
    ],
  },
  {
    slug: "tone",
    title: "Tone",
    skill: "Shape the sound with the bow, the pluck, and the contact point.",
    lessons: [
      {
        heading: "Three ingredients",
        body: "On a bowed instrument, tone comes from bow speed, bow weight, and contact point — where the hair meets the string between the bridge and the fingerboard. Change one of them and the sound changes. A loud, thin scratch is often too much weight and too little speed. A whisper that will not speak often needs a slower bow and a little more weight.",
      },
      {
        heading: "Where the hair sits",
        body: "Closer to the bridge, the string is tighter to move. The sound gets brighter and needs more weight. Closer to the fingerboard, it speaks more easily and turns softer and flutier. A straight bow, traveling parallel to the bridge, keeps that contact point steady so the tone does not fade in the middle of the stroke.",
      },
      {
        heading: "Plucking",
        body: "Pizzicato means you pluck the string instead of bowing it. Guitarists live here: a rest stroke stops on the next string and sounds fuller, while a free stroke swings past it and sounds lighter. Harpists change color the same way a bow does — plucking nearer the soundboard is brighter, and plucking nearer the center of the string is warmer.",
      },
    ],
    questions: [
      {
        prompt: "Which three things shape a bowed tone?",
        choices: [
          "Clef, key signature, and tempo",
          "Speed, weight, and contact point",
          "Rosin brand, chin rest, and mute",
          "Left-hand vibrato only",
        ],
        answer: 1,
      },
      {
        prompt: "What happens to the sound when you bow closer to the bridge?",
        choices: [
          "It gets brighter and needs more weight",
          "It always gets softer and easier",
          "The pitch drops a half step",
          "The string stops vibrating",
        ],
        answer: 0,
      },
      {
        prompt: "What does pizzicato mean?",
        choices: [
          "Bow at the tip",
          "Pluck the string",
          "Play with a mute",
          "Use a faster vibrato",
        ],
        answer: 1,
      },
      {
        prompt: "Why keep the bow parallel to the bridge?",
        choices: [
          "So the contact point stays steady",
          "So the left hand can vibrato",
          "So the note becomes a rest",
          "So the instrument changes clef",
        ],
        answer: 0,
      },
      {
        prompt: "On harp or guitar, plucking nearer the middle of the sounding length tends to sound how?",
        choices: ["Warmer", "A half step flat", "Like a snare drum", "An octave higher"],
        answer: 0,
      },
    ],
  },
  {
    slug: "left-hand",
    title: "The left hand",
    skill: "Stop the string in tune, one step at a time.",
    lessons: [
      {
        heading: "Shorter means higher",
        body: "A finger pressed into the string shortens the part that can vibrate, so the pitch rises. Lift the finger, and you are back toward the open string. If a note is sharp, the finger is usually too close to the bridge. If it is flat, the finger is usually too close to the nut or scroll.",
      },
      {
        heading: "Half steps and whole steps",
        body: "A half step is the smaller move, like F to F-sharp. A whole step is two half steps, like F to G. On violin and viola in first position, fingers 1, 2, 3, and 4 stop the string while the thumb supports the neck. Cello adds the thumb on the string only when you reach thumb position. Guitar frets already mark the half steps, so the finger lands just behind the fret.",
      },
      {
        heading: "Check the pitch",
        body: "Do not trust a finger just because it feels familiar. Match the note to a ringing open string or a drone. A D on the A string can ring against the open D. If the two sounds beat against each other, you are not in tune yet. Move the finger until the beats slow down and disappear.",
      },
    ],
    questions: [
      {
        prompt: "What happens to the pitch when a finger shortens the string?",
        choices: ["It goes higher", "It goes lower", "It stays the same", "It becomes a rest"],
        answer: 0,
      },
      {
        prompt: "A whole step is equal to how many half steps?",
        choices: ["One", "Two", "Three", "Four"],
        answer: 1,
      },
      {
        prompt: "In first position on violin, which fingers stop the string?",
        choices: ["Thumb, 1, and 2", "1, 2, 3, and 4", "Only the thumb", "2 and 3 only"],
        answer: 1,
      },
      {
        prompt: "A reliable way to check intonation is to",
        choices: [
          "Match the note to an open string or a drone",
          "Look only at the left elbow",
          "Speed up the bow until the pitch feels right",
          "Switch clefs and play it again",
        ],
        answer: 0,
      },
      {
        prompt: "On a guitar, what marks each half step?",
        choices: ["The pedals", "The frets", "The bridge mute", "The alto clef"],
        answer: 1,
      },
    ],
  },
  {
    slug: "scales",
    title: "Scales",
    skill: "Walk a major scale until the steps are ordinary.",
    lessons: [
      {
        heading: "The major pattern",
        body: "A major scale is a row of whole steps and half steps: whole, whole, half, whole, whole, whole, half. From C, that is C D E F G A B C, with the half steps from E to F and from B to C. The last step back up to the key note is always a half step in a major scale.",
      },
      {
        heading: "Why players live here",
        body: "Scales train the left hand, the bow or the pluck, and your ear at the same time. Start slow enough to hear every note. One long bow or one full pluck per note is enough. When the pitches are quiet and in tune, add a rhythm. Speed that arrives before the intonation is just a faster mistake.",
      },
      {
        heading: "Friendly keys",
        body: "G, D, and A major sit well on violin and viola because open strings live inside them. C and G major do the same for cello. Guitarists often start with C, G, D, A, and E. Use the open string in the scale as a tuning post every time you pass it.",
      },
    ],
    questions: [
      {
        prompt: "What is the step pattern of a major scale?",
        choices: [
          "Whole, whole, half, whole, whole, whole, half",
          "Whole, half, whole, whole, half, whole, whole",
          "Half, half, whole, half, half, whole, half",
          "Whole, whole, whole, half, whole, whole, half",
        ],
        answer: 0,
      },
      {
        prompt: "The last step up to the top note of a major scale is",
        choices: ["A whole step", "A half step", "An octave", "A rest"],
        answer: 1,
      },
      {
        prompt: "Why begin scale practice slowly?",
        choices: [
          "So you can hear whether each note is in tune",
          "So the time signature changes",
          "So the open strings go out of tune",
          "So you can skip the half steps",
        ],
        answer: 0,
      },
      {
        prompt: "Which key uses open strings comfortably on the violin?",
        choices: ["G major", "D-flat major", "G-flat major", "C-flat major"],
        answer: 0,
      },
      {
        prompt: "A scale is a map of",
        choices: ["A clef", "The notes of a key", "A bow grip", "A rest pattern"],
        answer: 1,
      },
    ],
  },
  {
    slug: "expression",
    title: "Expression",
    skill: "Turn correct notes into a phrase someone can follow.",
    lessons: [
      {
        heading: "Loud and soft are directions",
        body: "Dynamics tell you the size of the sound. Piano is soft, mezzo forte is moderately loud, and forte is loud. A crescendo grows louder. A diminuendo grows softer. On a bowed instrument you make that change with bow speed and weight, not by squeezing the left hand. A plucked instrument makes it with the speed and depth of the pluck.",
      },
      {
        heading: "How notes touch",
        body: "Articulation is the way one note meets the next. Legato is connected and smooth, sharing the bow or letting plucked notes ring into each other. Staccato is separated and short. An accent gives one note more weight than its neighbors. The rhythm can be correct and the phrase still feel blank if every note is touched the same way.",
      },
      {
        heading: "Play in sentences",
        body: "A phrase is a musical sentence. It has a start, a destination, and a place to breathe. Aim the sound toward the important note, then let the end of the phrase release. Listen to the line, not only to the finger that is about to land. When you can sing the phrase, the bow or the pluck has something to follow.",
      },
    ],
    questions: [
      {
        prompt: "What does a crescendo ask you to do?",
        choices: [
          "Get gradually louder",
          "Get gradually softer",
          "Separate every note",
          "Hold one pitch for the whole measure",
        ],
        answer: 0,
      },
      {
        prompt: "Legato playing sounds",
        choices: ["Connected and smooth", "Short and separated", "Like a measured silence", "A half step flat"],
        answer: 0,
      },
      {
        prompt: "Staccato means the notes are",
        choices: ["Tied across the barline", "Separated and short", "Played only on open strings", "Gradually louder"],
        answer: 1,
      },
      {
        prompt: "A phrase is best understood as",
        choices: ["A musical sentence", "A type of clef", "The lowest open string", "A whole-note rest"],
        answer: 0,
      },
      {
        prompt: "On a bowed instrument, a crescendo is made mainly by changing",
        choices: [
          "Bow speed and weight",
          "The clef in the part",
          "The number of strings on the instrument",
          "The time signature",
        ],
        answer: 0,
      },
    ],
  },
];

export function getLevel(slug: string) {
  return levels.find((level) => level.slug === slug);
}

export function levelIndex(slug: string) {
  return levels.findIndex((level) => level.slug === slug);
}
