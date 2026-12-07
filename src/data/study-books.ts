import type { InstrumentId } from "./types";
import type { Solo } from "./solos";

/** Suzuki books are sold by publishers, so they link to the Suzuki Association's repertoire page. */
const SUZUKI_REPERTOIRE = "https://www.suzukiassociation.org/repertoire/";

/** Study and method books that go with the solos, placed by grade. */
export const studyBooks: Record<InstrumentId, Solo[]> = {
  violin: [
    { id: "suzuki-1", grade: 1, kind: "suzuki", title: "Suzuki Violin School, Book 1", composer: "Shinichi Suzuki", note: "The first Suzuki book, built around listening and the Twinkle variations.", url: SUZUKI_REPERTOIRE },
    { id: "kayser", grade: 2, kind: "study", title: "36 Studies, Op. 20", composer: "Heinrich Ernst Kayser", note: "Short, elementary studies that build bowing and finger control.", imslp: "36 Violin Studies, Op.20 (Kayser, Heinrich Ernst)" },
    { id: "wohlfahrt", grade: 3, kind: "study", title: "60 Studies for the Violin, Op. 45", composer: "Franz Wohlfahrt", note: "Classic studies for developing bowing and shifting.", imslp: "60 Studies for the Violin, Op.45 (Wohlfahrt, Franz)" },
    { id: "kreutzer", grade: 5, kind: "study", title: "42 Études or Caprices", composer: "Rodolphe Kreutzer", note: "The standard set of advanced violin études.", imslp: "42 Études ou caprices (Kreutzer, Rodolphe)" },
  ],
  viola: [
    { id: "suzuki-1", grade: 1, kind: "suzuki", title: "Suzuki Viola School, Book 1", composer: "Shinichi Suzuki", note: "The first Suzuki viola book, for beginning players.", url: SUZUKI_REPERTOIRE },
    { id: "hermann", grade: 4, kind: "study", title: "Concert Studies for Viola, Op. 18", composer: "Friedrich Hermann", note: "Studies that bring together technique and musical phrasing for viola.", imslp: "Concert Studies for Viola, Op.18 (Hermann, Friedrich)" },
  ],
  cello: [
    { id: "suzuki-2", grade: 2, kind: "suzuki", title: "Suzuki Cello School, Book 2", composer: "Shinichi Suzuki", note: "The second Suzuki cello book, after the first pieces.", url: SUZUKI_REPERTOIRE },
    { id: "grutzmacher", grade: 4, kind: "study", title: "24 Etudes, Op. 38", composer: "Friedrich Grützmacher", note: "Intermediate cello études for technique and expression.", imslp: "24 Etudes, Op.38 for Cello (Grützmacher, Friedrich)" },
    { id: "schroeder", grade: 2, kind: "study", title: "170 Foundation Studies for Violoncello", composer: "Alwin Schroeder", note: "A large set of short studies that build the basics of left- and right-hand technique.", imslp: "170 Foundation Studies for Violoncello (Schroeder, Alwin)" },
    { id: "popper", grade: 5, kind: "study", title: "High School of Cello Playing, Op. 73", composer: "David Popper", note: "Advanced studies for cello technique and expression, with pieces that prepare for the harder concertos.", imslp: "High School of Cello Playing, Op.73 (Popper, David)" },
  ],
  bass: [
    { id: "simandl", grade: 3, kind: "study", title: "30 Etudes for the Double Bass", composer: "Franz Simandl", note: "The standard set of double bass studies for technique.", imslp: "30 Etudes for the Double Bass (Simandl, Franz)" },
  ],
  guitar: [
    { id: "suzuki-1", grade: 2, kind: "suzuki", title: "Suzuki Guitar School, Book 1", composer: "Shinichi Suzuki", note: "The first Suzuki guitar book, for early players.", url: SUZUKI_REPERTOIRE },
    { id: "coste", grade: 3, kind: "study", title: "25 Études, Op. 38", composer: "Napoléon Coste", note: "Classic guitar studies that build right- and left-hand skills.", imslp: "25 Études, Op.38 (Coste, Napoléon)" },
    { id: "giuliani-100", grade: 4, kind: "study", title: "24 Studies, Op. 100", composer: "Mauro Giuliani", note: "Studies for intermediate guitarists.", imslp: "24 Studies for the Guitar, Op.100 (Giuliani, Mauro)" },
  ],
  harp: [
    { id: "bochsa", grade: 3, kind: "study", title: "18 Entirely New Studies for the Harp", composer: "Nicolas-Charles Bochsa", note: "Studies that build technique on the harp.", imslp: "18 Entirely New Studies for the Harp (Bochsa, Nicholas Charles)" },
  ],
  piano: [
    { id: "suzuki-1", grade: 1, kind: "suzuki", title: "Suzuki Piano School, Volume 1", composer: "Shinichi Suzuki", note: "The first Suzuki piano book, starting with simple pieces by ear and by note.", url: SUZUKI_REPERTOIRE },
    { id: "czerny-599", grade: 2, kind: "method", title: "Practical Exercises for Beginners, Op. 599", composer: "Carl Czerny", note: "Early exercises that build fingering and reading skills.", imslp: "Practical Exercises for Beginners, Op.599 (Czerny, Carl)" },
    { id: "burgmuller", grade: 3, kind: "study", title: "25 Études faciles et progressives, Op. 100", composer: "Friedrich Burgmüller", note: "Easy, musical études that bridge beginner and early intermediate.", imslp: "25 Études faciles et progressives, Op.100 (Burgmüller, Friedrich)" },
    { id: "hanon", grade: 5, kind: "method", title: "The Virtuoso Pianist", composer: "Charles-Louis Hanon", note: "Daily technical exercises for finger strength and evenness.", imslp: "The Virtuoso Pianist (Hanon, Charles-Louis)" },
  ],
  voice: [
    { id: "concone", grade: 3, kind: "method", title: "50 Lessons, Op. 9", composer: "Giuseppe Concone", note: "Classic vocal lessons for breath, legato, and range.", imslp: "50 Lessons, Op.9 (Concone, Giuseppe)" },
  ],
};
