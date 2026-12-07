import type { InstrumentId } from "./types";

export type Grade = 1 | 2 | 3 | 4 | 5;

export type PieceKind = "solo" | "study" | "method" | "suzuki" | "concerto";

export type Solo = {
  id: string;
  grade: Grade;
  title: string;
  composer: string;
  note: string;
  /** Defaults to "solo". */
  kind?: PieceKind;
  /** Exact page name on IMSLP, with the composer in brackets at the end. */
  imslp?: string;
  /** Used instead of IMSLP for books that are not on IMSLP. */
  url?: string;
};

export const gradeLevels: Record<Grade, string> = {
  1: "Beginner",
  2: "Early beginner",
  3: "Developing",
  4: "Intermediate",
  5: "Upper intermediate",
};

export const IMSLP_HOME = "https://imslp.org";

/** Builds the link to one IMSLP work page from its exact page name. */
export function imslpPageUrl(page: string) {
  return `${IMSLP_HOME}/wiki/${encodeURI(page.replace(/ /g, "_"))}`;
}

/** IMSLP's own list of every score for an instrument. */
export const imslpCategory: Record<InstrumentId, string> = {
  violin: "Category:For violin",
  viola: "Category:For viola",
  cello: "Category:For cello",
  bass: "Category:For double bass",
  guitar: "Category:For guitar",
  harp: "Category:For harp",
  piano: "Category:For piano",
  voice: "Category:For voice, piano",
};

/**
 * Solo pieces grouped by level. Grades are a rough guide to difficulty,
 * not official exam grades. Grades with no entry have no IMSLP piece listed yet.
 */
export const solos: Record<InstrumentId, Solo[]> = {
  violin: [
    { id: "bach-minuet", grade: 1, title: "Minuet in G major, BWV Anh. 114", composer: "Johann Sebastian Bach", note: "A short, simple dance that makes a good first piece.", imslp: "Minuet in G major, BWV Anh.114 (Bach, Johann Sebastian)" },
    { id: "seitz-1", grade: 2, title: "Student Concerto No. 1, Op. 7", composer: "Friedrich Seitz", note: "An early concerto with piano accompaniment, a classic step after first pieces.", imslp: "Student Concerto No.1, Op.7 (Seitz, Friedrich)" },
    { id: "seitz-2", grade: 2, title: "Student Concerto No. 2, Op. 13", composer: "Friedrich Seitz", note: "The next Seitz concerto, with a little more range and technique.", imslp: "Student Concerto No.2, Op.13 (Seitz, Friedrich)" },
    { id: "seitz-3", grade: 3, title: "Student Concerto No. 3, Op. 12", composer: "Friedrich Seitz", note: "A fuller concerto that builds on the earlier Seitz works.", imslp: "Student Concerto No.3, Op.12 (Seitz, Friedrich)" },
    { id: "sitt", grade: 3, title: "Violin Concertino in E minor, Op. 31", composer: "Hans Sitt", note: "A short concertino with a tuneful, Romantic style.", imslp: "Violin Concertino in E minor, Op.31 (Sitt, Hans)" },
    { id: "accolay", grade: 4, title: "Violin Concerto No. 1 in A minor", composer: "Jean-Baptiste Accolay", note: "A popular concerto for students moving toward intermediate repertoire.", imslp: "Violin Concerto No.1 in A minor (Accolay, Jean-Baptiste)" },
    { id: "beriot", grade: 4, title: "Scène de ballet, Op. 100", composer: "Charles-Auguste de Bériot", note: "A bright, dance-like showpiece for the intermediate violinist.", imslp: "Scène de ballet, Op.100 (Bériot, Charles-Auguste de)" },
    { id: "handel", grade: 5, title: "Violin Sonata in A major, HWV 372", composer: "George Frideric Handel", note: "A Baroque sonata that teaches phrasing and a steady line.", imslp: "Violin Sonata in A major, HWV 372 (Handel, George Frideric)" },
    { id: "mozart-rondo", grade: 5, title: "Rondo in C major, K. 373", composer: "Wolfgang Amadeus Mozart", note: "A graceful Classical rondo with a singing melody.", imslp: "Rondo in C major, K.373 (Mozart, Wolfgang Amadeus)" },
  ],
  viola: [
    { id: "gavotte", grade: 1, title: "Viola Gavotte", composer: "Jerome Hill", note: "A short dance piece for beginning viola players.", imslp: "Viola Gavotte (Hill, Jerome)" },
    { id: "david-concertino", grade: 2, title: "Concertino for Viola and Piano, Op. 12", composer: "Ferdinand David", note: "A short, tuneful concertino for an early viola player.", imslp: "Concertino for Viola and Piano, Op.12 (David, Ferdinand)" },
    { id: "marcello", grade: 3, title: "Sonata for viola and piano in E minor", composer: "Benedetto Marcello", note: "A Baroque sonata with a clear, singing line.", imslp: "Sonata for viola and piano in E minor (Marcello, Benedetto)" },
    { id: "eccles", grade: 4, title: "Viola Sonata in G minor", composer: "Henry Eccles", note: "A Baroque sonata that suits intermediate players.", imslp: "Viola Sonata in G minor (Eccles, Henry)" },
    { id: "telemann", grade: 5, title: "Viola Concerto in G major, TWV 51:G9", composer: "Georg Philipp Telemann", note: "One of the best-known viola concertos, and a student staple.", imslp: "Viola Concerto, TWV 51:G9 (Telemann, Georg Philipp)" },
    { id: "stamitz", grade: 5, title: "Viola Concerto in D major, Op. 1", composer: "Carl Stamitz", note: "A bright Classical-era concerto that often turns up at auditions.", imslp: "Viola Concerto in D major, Op.1 (Stamitz, Carl Philipp)" },
  ],
  cello: [
    { id: "breval", grade: 2, title: "Cello Sonata in C major, Op. 40 No. 1", composer: "Jean-Baptiste Bréval", note: "A short, friendly sonata for an early cellist.", imslp: "Cello Sonata in C major, Op.40 No.1 (Bréval, Jean-Baptiste)" },
    { id: "popper", grade: 3, title: "Gavotte No. 2, Op. 23", composer: "David Popper", note: "A charming dance that is a favorite at this stage.", imslp: "Gavotte No.2, Op.23 (Popper, David)" },
    { id: "squire", grade: 4, title: "Tarantella, Op. 23", composer: "William Henry Squire", note: "A fast, lively showpiece for the intermediate cellist.", imslp: "Tarantella, Op.23 (Squire, William Henry)" },
    { id: "romberg-1", grade: 4, title: "Cello Concerto No. 1, Op. 2", composer: "Bernhard Romberg", note: "A Classical concerto that builds technique and musical style.", imslp: "Cello Concerto No.1, Op.2 (Romberg, Bernhard)" },
    { id: "romberg-2", grade: 5, title: "Cello Concerto No. 2, Op. 3", composer: "Bernhard Romberg", note: "A fuller concerto that suits advancing cellists.", imslp: "Cello Concerto No.2, Op.3 (Romberg, Bernhard)" },
    { id: "boccherini", grade: 5, title: "Cello Concerto in G major, G. 480", composer: "Luigi Boccherini", note: "A Classical concerto with a graceful, singing slow movement.", imslp: "Cello Concerto in G major, G.480 (Boccherini, Luigi)" },
  ],
  bass: [
    { id: "bottesini-tarantella", grade: 3, title: "Tarantella", composer: "Giovanni Bottesini", note: "A quick, lively piece that shows off the bass in a fun way.", imslp: "Tarantella (Bottesini, Giovanni)" },
    { id: "elephant", grade: 3, title: "The Elephant, from Carnival of the Animals", composer: "Camille Saint-Saëns", note: "A graceful, funny solo for the double bass, inside a larger suite.", imslp: "Carnival of the Animals (Saint-Saëns, Camille)" },
    { id: "bottesini-elegy", grade: 4, title: "Elegy", composer: "Giovanni Bottesini", note: "A short, songlike piece that shows the bass's lyrical side.", imslp: "Elegy (Bottesini, Giovanni)" },
    { id: "koussevitzky", grade: 4, title: "Chanson triste, Op. 2", composer: "Serge Koussevitzky", note: "A Romantic piece by the famous conductor, who began as a bassist.", imslp: "Chanson triste, Op.2 (Koussevitzky, Serge)" },
    { id: "vanhal", grade: 5, title: "Double Bass Concerto in D major", composer: "Johann Baptist Vanhal", note: "A Classical-era concerto that is widely used for study and auditions.", imslp: "Double Bass Concerto in D major (Vanhal, Johann Baptist)" },
    { id: "dittersdorf", grade: 5, title: "Double Bass Concerto No. 2 in E major", composer: "Carl Ditters von Dittersdorf", note: "A lively Classical concerto and another audition favorite.", imslp: "Double Bass Concerto No.2 in E major (Dittersdorf, Carl Ditters von)" },
  ],
  guitar: [
    { id: "tarrega-minuet", grade: 2, title: "Estudio en forma de minueto", composer: "Francisco Tárrega", note: "A short study in the form of a minuet.", imslp: "Estudio en forma de minueto (Tárrega, Francisco)" },
    { id: "lagrima", grade: 3, title: "Lágrima", composer: "Francisco Tárrega", note: "A short, tender prelude and a good early Romantic piece.", imslp: "Lágrima (Tárrega, Francisco)" },
    { id: "giuliani-op1", grade: 3, title: "Studio per la chitarra, Op. 1", composer: "Mauro Giuliani", note: "Right-hand arpeggio studies that many guitarists meet early on.", imslp: "Studio per la chitarra, Op.1 (Giuliani, Mauro)" },
    { id: "adelita", grade: 4, title: "Adelita", composer: "Francisco Tárrega", note: "A graceful mazurka that suits intermediate players.", imslp: "Adelita (Tárrega, Francisco)" },
    { id: "gran-vals", grade: 4, title: "Gran vals", composer: "Francisco Tárrega", note: "A popular waltz for the intermediate guitarist.", imslp: "Gran vals (Tárrega, Francisco)" },
    { id: "capricho", grade: 5, title: "Capricho árabe", composer: "Francisco Tárrega", note: "A serenade with a Moorish flavor.", imslp: "Capricho árabe (Tárrega, Francisco)" },
    { id: "recuerdos", grade: 5, title: "Recuerdos de la Alhambra", composer: "Francisco Tárrega", note: "A guitar classic built on a shimmering tremolo melody.", imslp: "Recuerdos de la Alhambra (Tárrega, Francisco)" },
  ],
  harp: [
    { id: "hasselmans-prelude", grade: 3, title: "Prélude, Op. 53", composer: "Alphonse Hasselmans", note: "A short, flowing solo piece for harp.", imslp: "Prélude, Op.53 (Hasselmans, Alphonse)" },
    { id: "hasselmans-chanson", grade: 3, title: "Chanson de Mai, Op. 40", composer: "Alphonse Hasselmans", note: "A short, graceful solo piece.", imslp: "Chanson de Mai, Op.40 (Hasselmans, Alphonse)" },
    { id: "pierne", grade: 4, title: "Impromptu-caprice, Op. 9", composer: "Gabriel Pierné", note: "A brilliant solo piece that harpists often play in competitions.", imslp: "Impromptu-caprice, Op.9 (Pierné, Gabriel)" },
    { id: "alvars-concertino", grade: 5, title: "Concertino for Harp and Orchestra, Op. 34", composer: "Elias Parish-Alvars", note: "A short Romantic concertino by one of the great 19th-century harpists.", imslp: "Concertino for Harp and Orchestra, Op.34 (Parish-Alvars, Elias)" },
  ],
  piano: [
    { id: "bach-minuet", grade: 1, title: "Minuet in G major, BWV Anh. 114", composer: "Johann Sebastian Bach", note: "A short, simple minuet that makes a good first piece.", imslp: "Minuet in G major, BWV Anh.114 (Bach, Johann Sebastian)" },
    { id: "diabelli", grade: 2, title: "Sonatina in F major, Op. 168 No. 1", composer: "Anton Diabelli", note: "A bright, clear sonatina with simple, balanced phrases.", imslp: "Piano Sonatina in F major, Op.168 No.1 (Diabelli, Anton)" },
    { id: "kuhlau-20", grade: 2, title: "Sonatina in C major, Op. 20 No. 1", composer: "Friedrich Kuhlau", note: "A classic first sonatina that many pianists learn early.", imslp: "Piano Sonatina in C major, Op.20 No.1 (Kuhlau, Friedrich)" },
    { id: "kuhlau-55-1", grade: 3, title: "Sonatina in C major, Op. 55 No. 1", composer: "Friedrich Kuhlau", note: "A lively sonatina that builds on the first Kuhlau sonatina.", imslp: "Piano Sonatina in C major, Op.55 No.1 (Kuhlau, Friedrich)" },
    { id: "kuhlau-55-2", grade: 3, title: "Sonatina in G major, Op. 55 No. 2", composer: "Friedrich Kuhlau", note: "A cheerful sonatina with a clear shape.", imslp: "Piano Sonatina in G major, Op.55 No.2 (Kuhlau, Friedrich)" },
    { id: "fur-elise", grade: 4, title: "Für Elise, WoO 59", composer: "Ludwig van Beethoven", note: "One of the best-known piano pieces, and a classic intermediate study.", imslp: "Für Elise, WoO 59 (Beethoven, Ludwig van)" },
    { id: "bach-prelude", grade: 4, title: "Prelude and Fugue in C major, BWV 846", composer: "Johann Sebastian Bach", note: "The famous C major Prelude from Book 1 of The Well-Tempered Clavier.", imslp: "Prelude and Fugue in C major, BWV 846 (Bach, Johann Sebastian)" },
    { id: "mozart-545", grade: 5, title: "Piano Sonata No. 16 in C major, K. 545", composer: "Wolfgang Amadeus Mozart", note: "A bright, clear Classical sonata that many students learn.", imslp: "Piano Sonata No.16 in C major, K.545 (Mozart, Wolfgang Amadeus)" },
    { id: "mozart-331", grade: 5, title: "Piano Sonata No. 11 in A major, K. 331", composer: "Wolfgang Amadeus Mozart", note: "Ends with the lively \"Rondo alla turca.\"", imslp: "Piano Sonata No.11, K.331 (Mozart, Wolfgang Amadeus)" },
  ],
  voice: [
    { id: "mozart-wiegenlied", grade: 1, title: "Wiegenlied (Lullaby), K. 350", composer: "Wolfgang Amadeus Mozart", note: "A gentle lullaby with a simple, singable line.", imslp: "Wiegenlied, K.350 (Mozart, Wolfgang Amadeus)" },
    { id: "schubert-wiegenlied", grade: 1, title: "Wiegenlied (Lullaby), D. 498", composer: "Franz Schubert", note: "A tender, simple lullaby for a beginning singer.", imslp: "Wiegenlied, D.498 (Schubert, Franz)" },
    { id: "purcell-roses", grade: 2, title: "Sweeter than roses", composer: "Henry Purcell", note: "A short, elegant English song from the Baroque period.", imslp: "Sweeter than roses (Purcell, Henry)" },
    { id: "quilter", grade: 3, title: "Now sleeps the crimson petal", composer: "Roger Quilter", note: "A gentle English art song with a flowing piano part.", imslp: "Now Sleeps the Crimson Petal (Quilter, Roger (Cuthbert))" },
    { id: "heidenroslein", grade: 3, title: "Heidenröslein, D. 257", composer: "Franz Schubert", note: "A short, charming song about a rose and a boy.", imslp: "Heidenröslein, D.257 (Schubert, Franz)" },
    { id: "bist-du-bei-mir", grade: 3, title: "Bist du bei mir, BWV 508", composer: "Johann Sebastian Bach", note: "A tender, simple love song that many singers learn early.", imslp: "Bist du bei mir, BWV 508 (Bach, Johann Sebastian)" },
    { id: "veilchen", grade: 4, title: "Das Veilchen, K. 476", composer: "Wolfgang Amadeus Mozart", note: "A short, vivid song about a violet.", imslp: "Das Veilchen, K.476 (Mozart, Wolfgang Amadeus)" },
    { id: "haydn-told", grade: 4, title: "She never told her love, Hob. XXVIa:34", composer: "Joseph Haydn", note: "A charming, lightly ornamented song for an intermediate singer.", imslp: "She never told her love, Hob.XXVIa:34 (Haydn, Joseph)" },
    { id: "an-die-musik", grade: 5, title: "An die Musik, D. 547", composer: "Franz Schubert", note: "A warm, flowing song in praise of music.", imslp: "An die Musik, D.547 (Schubert, Franz)" },
    { id: "care-selve", grade: 5, title: "Care selve, HWV 88", composer: "George Frideric Handel", note: "A Baroque aria that teaches legato and breath control.", imslp: "Care selve, aure grate, HWV 88 (Handel, George Frideric)" },
  ],
};
