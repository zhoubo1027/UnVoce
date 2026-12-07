export type ListenPiece = {
  composer: string;
  title: string;
  /** Roughly how long it takes, for example "5 min". */
  length: string;
  /** Why it is a good first listen. */
  why: string;
  /** One thing to notice while it plays. */
  hear: string;
};

export type ListenPath = {
  id: string;
  title: string;
  blurb: string;
  pieces: ListenPiece[];
};

export type ListenTip = { heading: string; body: string };

export const listenTips: ListenTip[] = [
  {
    heading: "Start with one movement",
    body: "A symphony can last an hour, but it is made of separate movements. Listen to one that runs 4 to 10 minutes. You do not need to hear the whole piece the first time.",
  },
  {
    heading: "Listen once with nothing else on",
    body: "Put the phone down for one play-through. Many of these pieces change slowly, and you will miss the best moments if you are scrolling.",
  },
  {
    heading: "Follow one voice or instrument",
    body: "Pick the cello, or the top violin line, or the singer, and follow only that for a minute. Then switch. The music opens up quickly this way.",
  },
  {
    heading: "Hear it more than once",
    body: "Classical music rewards repeats. The second and third listens are where the tune sticks and the small details appear.",
  },
  {
    heading: "Compare two recordings",
    body: "The same piece sounds different in the hands of different players. Search the title with a second performer's name and notice what changes: speed, weight, and mood.",
  },
];

export const listenPaths: ListenPath[] = [
  {
    id: "five-minutes",
    title: "I only have five minutes",
    blurb: "Short, famous pieces with a tune you can hum after one listen.",
    pieces: [
      {
        composer: "Bach",
        title: "Air on the G String",
        length: "5 min",
        why: "A slow melody that floats above a walking bass. It is calm and easy to follow.",
        hear: "Notice how the bass moves steadily, like footsteps, while the violin line stretches out above it.",
      },
      {
        composer: "Mozart",
        title: "Eine kleine Nachtmusik, first movement",
        length: "6 min",
        why: "Bright, clear, and quick. It shows what the Classical era sounded like at its most charming.",
        hear: "Listen for the opening call and the answer that follows it, like two people in a quick conversation.",
      },
      {
        composer: "Tchaikovsky",
        title: "Dance of the Sugar Plum Fairy",
        length: "2 min",
        why: "A tiny, glittering piece that you will recognise even if you have never heard its name.",
        hear: "The high, bell-like sound comes from the celesta, an instrument that looks like a small piano.",
      },
      {
        composer: "Pachelbel",
        title: "Canon in D",
        length: "5 min",
        why: "The same few bars repeat while new layers pile on top, which makes the structure easy to hear.",
        hear: "Count how many times the opening bass pattern repeats, and notice what each violin adds on top.",
      },
    ],
  },
  {
    id: "calm",
    title: "I want something calm",
    blurb: "Slow, quiet music for studying, resting, or winding down.",
    pieces: [
      {
        composer: "Debussy",
        title: "Clair de lune",
        length: "5 min",
        why: "A gentle piano piece that feels like moonlight. The harmonies drift rather than push forward.",
        hear: "Listen to how the opening is almost a whisper, and how the middle swells before it settles back down.",
      },
      {
        composer: "Satie",
        title: "Gymnopédie No. 1",
        length: "3 min",
        why: "Very simple and very still. Few notes, lots of space.",
        hear: "The left hand rocks gently in the same pattern the whole way through while a quiet tune floats above.",
      },
      {
        composer: "Barber",
        title: "Adagio for Strings",
        length: "8 min",
        why: "One long, rising line played only by strings. It is among the most moving pieces ever written.",
        hear: "Listen for the climax near the end, then the sudden silence just before the final phrase.",
      },
      {
        composer: "Vaughan Williams",
        title: "The Lark Ascending",
        length: "15 min",
        why: "A solo violin imitates a skylark rising over the English countryside.",
        hear: "The violin sounds like a bird in flight, with long held notes and quick, free runs.",
      },
    ],
  },
  {
    id: "dramatic",
    title: "I like big, dramatic music",
    blurb: "If you love film scores, start here. Full orchestras, strong rhythms, big endings.",
    pieces: [
      {
        composer: "Beethoven",
        title: "Symphony No. 5, first movement",
        length: "7 min",
        why: "The famous four-note opening, then seven minutes built almost entirely out of it.",
        hear: "Count how many times you hear the opening four notes in different instruments and different keys.",
      },
      {
        composer: "Holst",
        title: "Mars, from The Planets",
        length: "7 min",
        why: "A relentless march that inspired decades of film music. It is loud, tense, and exciting.",
        hear: "The strings play with the wood of the bow to make a harsh tapping, which starts the whole piece.",
      },
      {
        composer: "Grieg",
        title: "In the Hall of the Mountain King",
        length: "3 min",
        why: "A simple tune that starts almost in silence and grows louder and faster until it is a stampede.",
        hear: "The theme never changes. Only the speed, volume, and the number of instruments playing it grow.",
      },
      {
        composer: "Dvořák",
        title: "Symphony No. 9 (From the New World), fourth movement",
        length: "11 min",
        why: "Heroic and tuneful, with a main theme you will already know from films and adverts.",
        hear: "Near the end, the themes from earlier movements come back one after another, like a recap.",
      },
    ],
  },
  {
    id: "piano",
    title: "I love the piano",
    blurb: "Four pieces that show what one player and one instrument can do.",
    pieces: [
      {
        composer: "Chopin",
        title: "Nocturne in E-flat major, Op. 9 No. 2",
        length: "4 min",
        why: "A song without words. The right hand sings and the left hand gently accompanies.",
        hear: "Each time the melody returns, it is decorated with more notes. Listen for how the player makes it sound free.",
      },
      {
        composer: "Beethoven",
        title: "Piano Sonata No. 14 (Moonlight), first movement",
        length: "6 min",
        why: "Slow, dark, and hypnotic. The same rolling pattern runs underneath the entire movement.",
        hear: "Underneath the rolling triplets, a slow melody enters and rises and falls like someone thinking aloud.",
      },
      {
        composer: "Bach",
        title: "Goldberg Variations, Aria",
        length: "3 min",
        why: "A short, elegant theme that Bach then turns into thirty variations. A good way to meet Bach on the piano.",
        hear: "The music is decorated with many small ornaments. Listen to how each note is shaped.",
      },
      {
        composer: "Liszt",
        title: "La campanella",
        length: "5 min",
        why: "Fast, sparkling, and showy. It imitates tiny bells and is a favourite among piano students.",
        hear: "Listen for the very high repeated notes, the bells, which keep returning against the shifting tune.",
      },
    ],
  },
  {
    id: "strings",
    title: "I am drawn to strings",
    blurb: "Violin, cello, and string orchestra. Start here if you play or want to.",
    pieces: [
      {
        composer: "Bach",
        title: "Cello Suite No. 1, Prelude",
        length: "3 min",
        why: "One cello, no accompaniment, and yet it sounds like several voices playing at once.",
        hear: "Notice how the cello plays a flowing pattern that hints at a bass line and a melody at the same time.",
      },
      {
        composer: "Vivaldi",
        title: "The Four Seasons: Spring, first movement",
        length: "4 min",
        why: "Violins imitate birdsong, a stream, and a thunderstorm. It is music that paints pictures.",
        hear: "Listen for the trilling violins, which are the birds, and the dark rumbling strings, which are the storm.",
      },
      {
        composer: "Mendelssohn",
        title: "Violin Concerto in E minor, first movement",
        length: "12 min",
        why: "A soaring violin tune appears in the first few bars and does not let go. It is one of the most loved concertos.",
        hear: "Listen for the cadenza, where the orchestra stops and the soloist plays alone, then the orchestra slips quietly back in.",
      },
      {
        composer: "Tchaikovsky",
        title: "Serenade for Strings, first movement",
        length: "10 min",
        why: "Strings only, lush and warm. It shows how rich a full string orchestra can sound.",
        hear: "The slow, grand opening comes back at the very end, so the movement is framed like a picture.",
      },
    ],
  },
  {
    id: "voices",
    title: "I want to hear voices",
    blurb: "Opera, choir, and song. The human voice as the instrument.",
    pieces: [
      {
        composer: "Handel",
        title: "Hallelujah, from Messiah",
        length: "4 min",
        why: "A full choir at its most joyful. The audience traditionally stands for it.",
        hear: "The voices enter at different times on the same words, and then lock together in huge chords.",
      },
      {
        composer: "Mozart",
        title: "Der Hölle Rache (Queen of the Night aria), from The Magic Flute",
        length: "3 min",
        why: "A soprano part so high and so fast that it is famous for being difficult.",
        hear: "Listen for the very high, quick notes. Each one is sung clearly, with no slide.",
      },
      {
        composer: "Puccini",
        title: "Nessun dorma, from Turandot",
        length: "3 min",
        why: "A tenor aria that builds quietly and ends in one of opera's most famous high notes.",
        hear: "The tune is soft at first. Listen for how the voice and orchestra rise together to the final line.",
      },
      {
        composer: "Schubert",
        title: "Ave Maria",
        length: "5 min",
        why: "A simple, prayerful song for voice and piano, and a good example of the art song.",
        hear: "The piano repeats a rolling pattern under the voice. It is the calm river that carries the tune.",
      },
    ],
  },
  {
    id: "more",
    title: "I am ready to go deeper",
    blurb: "After a few of the above, try these. They are longer and more rewarding the more you listen.",
    pieces: [
      {
        composer: "Brahms",
        title: "Symphony No. 3, third movement",
        length: "6 min",
        why: "A wistful, sighing melody that begins in the cellos. It feels like looking back on something.",
        hear: "The theme is passed from the cellos to the horn to the woodwinds. Follow it from instrument to instrument.",
      },
      {
        composer: "Mahler",
        title: "Symphony No. 5, Adagietto",
        length: "10 min",
        why: "Only strings and harp, and a long, slow build in feeling. It is among the most famous slow movements.",
        hear: "Listen to the harp, which gently sets the pulse, and the strings that slowly lift above it.",
      },
      {
        composer: "Ravel",
        title: "Boléro",
        length: "15 min",
        why: "One theme and one rhythm repeating for fifteen minutes. The only thing that changes is who plays it.",
        hear: "Listen for the snare drum, which never stops, and for each new instrument that takes the tune.",
      },
      {
        composer: "Stravinsky",
        title: "The Firebird, Finale",
        length: "4 min",
        why: "A quiet horn tune grows into a blazing, triumphant ending. Stravinsky's writing for orchestra is dazzling.",
        hear: "The hushed opening melody in the horn is repeated until the whole orchestra joins it.",
      },
    ],
  },
];
