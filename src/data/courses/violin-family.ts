import type { Course } from "@/data/courses/types";
import type { StaffColumn } from "@/data/figures";

const q = (prompt: string, choices: string[], answer: number) => ({ prompt, choices, answer });

const violinOpen: StaffColumn[] = [
  { notes: [{ pos: -5 }], dur: "whole", label: "G" },
  { notes: [{ pos: -1 }], dur: "whole", label: "D" },
  { notes: [{ pos: 3 }], dur: "whole", label: "A" },
  { notes: [{ pos: 7 }], dur: "whole", label: "E" },
];

const violaOpen: StaffColumn[] = [
  { notes: [{ pos: -3 }], dur: "whole", label: "C" },
  { notes: [{ pos: 1 }], dur: "whole", label: "G" },
  { notes: [{ pos: 5 }], dur: "whole", label: "D" },
  { notes: [{ pos: 9 }], dur: "whole", label: "A" },
];

const celloOpen: StaffColumn[] = [
  { notes: [{ pos: -4 }], dur: "whole", label: "C" },
  { notes: [{ pos: 0 }], dur: "whole", label: "G" },
  { notes: [{ pos: 4 }], dur: "whole", label: "D" },
  { notes: [{ pos: 8 }], dur: "whole", label: "A" },
];

const bassOpenWritten: StaffColumn[] = [
  { notes: [{ pos: -2 }], dur: "whole", label: "E" },
  { notes: [{ pos: 1 }], dur: "whole", label: "A" },
  { notes: [{ pos: 4 }], dur: "whole", label: "D" },
  { notes: [{ pos: 7 }], dur: "whole", label: "G" },
];

const dMajorOnA = [
  { finger: 0, semitones: 0, note: "A" },
  { finger: 1, semitones: 2, note: "B" },
  { finger: 2, semitones: 4, note: "C♯" },
  { finger: 3, semitones: 5, note: "D" },
  { finger: 4, semitones: 7, note: "E" },
];

export const violinCourse: Course = {
  slug: "violin",
  topic: "violin",
  title: "Violin: first year",
  tagline: "Tuning, bow control, and your first scale, with a picture for every step.",
  level: "Beginner",
  units: [
    {
      heading: "Four strings, tuned in fifths",
      body: "The violin has four strings. From lowest to highest they are G, D, A, and E, and each one sits a perfect fifth above the one before it. Tune the A string first against a tuner or a 440 Hz reference. Then bow A and D together and adjust D until the two strings ring as one. Repeat for D with G, and A with E. Use the fine tuners on the tailpiece for small moves and save the pegs for big ones.",
      figures: [
        {
          kind: "strings",
          strings: [
            { name: "G", pitch: "G3" },
            { name: "D", pitch: "D4" },
            { name: "A", pitch: "A4" },
            { name: "E", pitch: "E5" },
          ],
          gaps: ["fifth", "fifth", "fifth"],
          caption: "The violin's four open strings, low to high, each a fifth apart.",
        },
      ],
      tryIt: "Pluck each open string with your right index finger and say its name out loud: G, D, A, E.",
    },
    {
      heading: "A balanced setup",
      body: "Stand or sit tall with your feet about shoulder width apart. The violin rests on your left collarbone and is steadied by your jaw, with a shoulder rest if you need one. Let the scroll point a little to the left of center and hold the instrument roughly level with the floor. Your left hand should support the neck, not strangle it, and your shoulders should stay low. If your neck cranks or your shoulder rises, set the violin down and start again.",
      tryIt: "Look in a mirror. Check that your shoulders are level and your jaw is relaxed before you play a note.",
    },
    {
      heading: "Bow: place, weight, speed",
      body: "Three things shape every bow stroke: where the hair touches the string (contact point), how much arm weight rests in the hair (weight), and how fast the bow moves (speed). A full, centered sound lives roughly midway between the fingerboard and the bridge, with the bow parallel to the bridge. Closer to the fingerboard (sul tasto) the tone turns soft and airy. Closer to the bridge (sul ponticello) it turns glassy and edgy. The frog gives the most weight and the tip the least.",
      figures: [
        {
          kind: "bow",
          caption: "Top: the parts of the bow. Bottom: how the sound changes along the string.",
        },
      ],
      tryIt: "Bow the open A string slowly in the middle of the bow. Then drift toward the fingerboard and back and listen for the change.",
    },
    {
      heading: "Fingers on the string",
      body: "Left-hand fingers are numbered 1 to 4, starting with the index finger. An open string is 0. In the key of D major on the A string, your fingers land on B, C♯, D, and E. The spacing is whole step, whole step, half step, whole step. The half step between fingers 2 and 3 is the one that makes the scale sound right, so keep those two fingers close together.",
      figures: [
        {
          kind: "fingerboard",
          string: "A",
          dots: dMajorOnA,
          caption: "Finger spacing on the A string in D major. The half step sits between fingers 2 and 3.",
        },
      ],
      tryIt: "Play A, B, C♯, D, E slowly. Listen for the small gap between C♯ and D, then adjust your fingers until it sounds like it belongs there.",
    },
    {
      heading: "Reading the violin's range",
      body: "Violin music is written in treble clef. The open G hangs below the staff under two ledger lines, D sits just under the bottom line, A is in the second space, and E is in the top space. The violin's whole range runs from that open G to notes far above the top of the treble staff.",
      figures: [
        {
          kind: "staff",
          clef: "treble",
          columns: violinOpen,
          caption: "The four open strings written in treble clef.",
        },
        {
          kind: "range",
          items: [{ name: "Violin", low: 55, high: 105, text: "G3 to A7" }],
          caption: "The violin's range against the whole piano keyboard.",
        },
      ],
      tryIt: "Point at each open-string note on the staff above and play the matching string.",
    },
  ],
  questions: [
    q("What are the violin's open strings from lowest to highest?", ["E, A, D, G", "G, D, A, E", "C, G, D, A", "D, G, A, E"], 1),
    q("What interval separates neighboring violin strings?", ["A perfect fifth", "An octave", "A perfect fourth", "A whole step"], 0),
    q("Where does the bow sound glassy and edgy?", ["Over the fingerboard", "Near the bridge", "At the frog only", "Behind the bridge"], 1),
    q("In D major on the A string, which note does finger 3 play?", ["B", "C♯", "D", "E"], 2),
    q("Which three things shape a bow stroke?", ["Contact point, weight, speed", "Color, length, loudness", "Frog, tip, strap", "Tuning, rosin, rest"], 0),
  ],
};

export const violaCourse: Course = {
  slug: "viola",
  topic: "viola",
  title: "Viola: first year",
  tagline: "Alto clef, a deeper sound, and the inner voice of the string family.",
  level: "Beginner",
  units: [
    {
      heading: "Four strings, a fifth below the violin",
      body: "The viola's open strings are C, G, D, and A, low to high, each a perfect fifth from its neighbor. That is the violin's G, D, and A with a low C added below and the high E removed. The viola is slightly larger, so the strings are a little longer and the sound is darker and rounder.",
      figures: [
        {
          kind: "strings",
          strings: [
            { name: "C", pitch: "C3" },
            { name: "G", pitch: "G3" },
            { name: "D", pitch: "D4" },
            { name: "A", pitch: "A4" },
          ],
          gaps: ["fifth", "fifth", "fifth"],
          caption: "The viola's open strings: C, G, D, A.",
        },
      ],
      tryIt: "Pluck the open strings from the C up to the A, then play the same letters on a violin if you have one nearby and hear the difference.",
    },
    {
      heading: "A setup built for a bigger instrument",
      body: "Violas come in more sizes than violins, so fit matters. Your arm should reach the scroll with your elbow slightly bent. The bow is a little heavier than a violin bow, and the strings need a bit more arm weight and a slightly slower stroke to speak clearly. Keep the left-hand fingers curved and let the wider spacing happen gradually. Never force a stretch.",
      tryIt: "Bow an open A string with a slow, heavy stroke. Then try a faster, lighter one and notice what the viola prefers.",
    },
    {
      heading: "Reading alto clef",
      body: "Viola music is usually written in alto clef. In this clef the middle line of the staff is middle C. Learn the open strings by their places: the low C sits in the space below the first ledger line, G is the first space, D is the third space, and A is above the staff. Treble clef appears too, when the music climbs high.",
      figures: [
        {
          kind: "staff",
          clef: "alto",
          columns: violaOpen,
          caption: "The viola's open strings in alto clef. Middle C is the middle line.",
        },
      ],
      tryIt: "Cover the letters under the staff and name each open string from its position.",
    },
    {
      heading: "Fingerboard patterns carry over",
      body: "Finger patterns on the viola match the violin's, just with more physical space between the notes. On the A string in D major your fingers still land on B, C♯, D, and E, with the half step between fingers 2 and 3. If you can play a pattern on one string, you can play the same pattern on the next string over.",
      figures: [
        {
          kind: "fingerboard",
          string: "A",
          dots: dMajorOnA,
          caption: "The same D major pattern on the viola's A string.",
        },
      ],
      tryIt: "Play the pattern on the A string, then try the same shape starting on the D string: D, E, F♯, G, A.",
    },
    {
      heading: "The inner voice",
      body: "In a string quartet or an orchestra the viola often plays inner harmony: the notes between the melody on top and the bass line below. Those notes help decide whether a chord sounds bright, dark, or unsettled. A good violist listens across the section and blends rather than competes. Learn to enjoy the middle of the sound.",
      figures: [
        {
          kind: "range",
          items: [{ name: "Viola", low: 48, high: 88, text: "C3 to E6" }],
          caption: "The viola's range, from the low C to the high E.",
        },
      ],
      tryIt: "Listen to a string quartet recording and try to follow only the second-lowest line for one minute.",
    },
  ],
  questions: [
    q("What is the viola's lowest open string?", ["G", "C", "E", "D"], 1),
    q("Which clef does the viola use most?", ["Treble", "Bass", "Alto", "Tenor"], 2),
    q("In alto clef, which line is middle C?", ["The bottom line", "The middle line", "The top line", "The space above the staff"], 1),
    q("How does the viola relate to the violin's tuning?", ["A fifth lower", "An octave lower", "A fourth higher", "The same"], 0),
    q("What does the viola often play in a string quartet?", ["Inner harmony", "Only the top melody", "Only the lowest bass", "Percussion"], 0),
  ],
};

export const celloCourse: Course = {
  slug: "cello",
  topic: "cello",
  title: "Cello: first year",
  tagline: "Sit well, draw a long bow, and read bass clef.",
  level: "Beginner",
  units: [
    {
      heading: "Four strings, an octave below the viola",
      body: "The cello's open strings are C, G, D, and A, low to high, in perfect fifths. They are the same letters as the viola's but one octave lower. Tune A first, then bow it with D and tune D, then bow D with G, then G with C. The big pegs turn slowly, so small movements go a long way. Use the fine tuners on the tailpiece when you can.",
      figures: [
        {
          kind: "strings",
          strings: [
            { name: "C", pitch: "C2" },
            { name: "G", pitch: "G2" },
            { name: "D", pitch: "D3" },
            { name: "A", pitch: "A3" },
          ],
          gaps: ["fifth", "fifth", "fifth"],
          caption: "The cello's open strings: C, G, D, A, an octave below the viola.",
        },
      ],
      tryIt: "Pluck each string with your right thumb and index finger and say its name.",
    },
    {
      heading: "Sit so the cello is easy to hold",
      body: "Sit on the front half of the chair with your feet flat and your knees comfortably apart. The cello touches your chest and the insides of your knees, and the endpin sets the height. Adjust it so your left hand reaches the first position without leaning and your bow arm sits at a comfortable height. Your back stays tall but not stiff, and your arms hang from relaxed shoulders.",
      tryIt: "Sit with the cello and breathe. If your shoulders rise, lower the endpin or adjust your chair and try again.",
    },
    {
      heading: "A bow that sings",
      body: "The bow arm moves from the shoulder, the elbow, and the wrist together. Arm weight sinks into the string, and the bow draws straight, parallel to the bridge. The same three controls apply as on every bowed string: contact point, weight, and speed. Near the fingerboard the sound is soft, near the bridge it grows bright and intense, and a long slow bow near the middle makes the cello sing.",
      figures: [
        {
          kind: "bow",
          caption: "Parts of the bow and the contact point lanes, as on every bowed string.",
        },
      ],
      tryIt: "Play whole-bow open D strokes, counting four slow beats down and four slow beats up.",
    },
    {
      heading: "Bass clef is home",
      body: "Cello music is written mostly in bass clef. The open C sits on the second ledger line below the staff, the open G is on the bottom line, the open D is on the middle line, and the open A is on the top line. When the music climbs, cellists read tenor clef and sometimes treble. Learn each clef one at a time.",
      figures: [
        {
          kind: "staff",
          clef: "bass",
          columns: celloOpen,
          caption: "The cello's open strings in bass clef.",
        },
      ],
      tryIt: "Name the open strings from the staff with the letters covered, then check yourself.",
    },
    {
      heading: "Range and thumb position",
      body: "The cello's range reaches from the open C below the bass staff to notes high above it. In the highest register the left thumb comes up from behind the neck and rests on the string with the fingers. This is called thumb position, and it lets you play high notes with the same hand frame that you use lower.",
      figures: [
        {
          kind: "range",
          items: [{ name: "Cello", low: 36, high: 81, text: "C2 to A5" }],
          caption: "The cello's range on the piano keyboard.",
        },
      ],
      tryIt: "Listen to the opening of a Bach cello suite and hear how a single instrument covers low and high registers.",
    },
  ],
  questions: [
    q("What are the cello's open strings from lowest to highest?", ["E, A, D, G", "G, D, A, E", "C, G, D, A", "C, D, G, A"], 2),
    q("How does the cello relate to the viola's strings?", ["Same letters, an octave lower", "Same letters, a fifth lower", "Different letters, a fourth higher", "Exactly the same pitches"], 0),
    q("Which clef is the cello's home clef?", ["Treble", "Alto", "Bass", "Soprano"], 2),
    q("What sets how tall the cello sits?", ["The tuning pegs", "The endpin", "The bridge", "The bow"], 1),
    q("What is thumb position used for?", ["Tuning the strings", "Playing high notes", "Holding the bow", "Muting the strings"], 1),
  ],
};

export const bassCourse: Course = {
  slug: "double-bass",
  topic: "bass",
  title: "Double bass: first year",
  tagline: "Stand tall, play in fourths, and be the foundation.",
  level: "Beginner",
  units: [
    {
      heading: "Four strings, tuned in fourths",
      body: "The orchestral double bass is tuned in perfect fourths rather than fifths: E, A, D, and G from lowest to highest. The fourths keep the fingerboard manageable, because the notes on the bass sit so far apart. Tune with a tuner, and keep your ears open for how the open strings ring together.",
      figures: [
        {
          kind: "strings",
          strings: [
            { name: "E", pitch: "E1" },
            { name: "A", pitch: "A1" },
            { name: "D", pitch: "D2" },
            { name: "G", pitch: "G2" },
          ],
          gaps: ["fourth", "fourth", "fourth"],
          caption: "The double bass's open strings, each a fourth apart.",
        },
      ],
      tryIt: "Pluck each open string and say the name, then sing along with the pitch.",
    },
    {
      heading: "Stand or sit with the bass",
      body: "Bass players stand or sit on a tall stool. The instrument leans slightly against your body, and you hold it steady with your legs and your torso, not your arms. The endpin sets the height. Adjust it so your left hand reaches the first position without stretching and your right arm can bow across all four strings. Keep your weight balanced on both feet or both sit bones.",
      tryIt: "Stand with the bass and let your arms hang loose. If your shoulders tense, adjust the endpin before you play.",
    },
    {
      heading: "Two ways to hold the bow",
      body: "Bass players use two main bow holds. The French bow hold looks like the cello's, with the palm facing down and the fingers curved over the stick. The German bow hold has the palm facing up, with the hand under a larger frog. Both work, and both produce a clean, strong tone. Whichever you use, stay relaxed and let the weight of your arm sink into the string.",
      figures: [
        {
          kind: "bow",
          caption: "Parts of the bow and the contact point lanes, as on every bowed string.",
        },
      ],
      tryIt: "Bow the open E and A strings with slow, even strokes, listening for a clean start to every note.",
    },
    {
      heading: "Written higher than it sounds",
      body: "Bass parts are written in bass clef, but the instrument sounds an octave lower than written. This keeps the notes on the staff and away from too many ledger lines. Because the notes are so far apart, bass players often use fingers 1, 2, and 4, skipping the third finger, and shift position frequently.",
      figures: [
        {
          kind: "staff",
          clef: "bass",
          columns: bassOpenWritten,
          caption: "Open strings as written in bass clef. They sound an octave lower.",
        },
      ],
      tryIt: "Say each written note name, then pluck the string and listen for the low pitch.",
    },
    {
      heading: "Pizzicato and the walking line",
      body: "Plucking is central to bass playing, especially in jazz, where you walk a steady line of quarter notes through the harmony. Pluck with the side of your index finger near the end of the fingerboard and keep the pulse even. The bass range is the lowest of the string family, and its job is to anchor the harmony and the beat.",
      figures: [
        {
          kind: "range",
          items: [{ name: "Double bass", low: 28, high: 67, text: "E1 to G4" }],
          caption: "The double bass's range on the piano keyboard.",
        },
      ],
      tryIt: "Tap a steady quarter-note pulse at 60 beats per minute and pluck one open string on every beat.",
    },
  ],
  questions: [
    q("How is the orchestral double bass tuned, from lowest to highest?", ["G, D, A, E", "C, G, D, A", "E, A, D, G", "A, D, G, C"], 2),
    q("What interval separates the bass's strings?", ["A perfect fourth", "A perfect fifth", "A third", "An octave"], 0),
    q("How does a written bass note sound?", ["An octave lower than written", "An octave higher than written", "Exactly as written", "A fifth higher"], 0),
    q("Which fingers do bass players mostly use in lower positions?", ["1, 2, and 3", "1, 2, and 4", "Only 1", "2, 3, and 4"], 1),
    q("What is the bass's role in a section?", ["Anchoring the harmony and the beat", "Playing only solos", "Doubling the violins", "Keeping silent"], 0),
  ],
};
