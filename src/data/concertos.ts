import type { InstrumentId } from "./types";
import type { Solo } from "./solos";

/**
 * Famous concertos. These are harder than Grade 5, so they are shown in their
 * own section and not by grade. The grade field is not used for display here.
 * Entries with `url` link outside IMSLP, for works still under copyright.
 */
function concerto(id: string, title: string, composer: string, note: string, imslp: string, url?: string): Solo {
  return { id, grade: 5, kind: "concerto", title, composer, note, imslp, url };
}

/**
 * Concerto ids from easiest to hardest, per instrument. This is a general estimate
 * of difficulty, not an official ranking.
 */
const easiestFirst: Partial<Record<InstrumentId, string[]>> = {
  violin: ["mozart-219", "bach-1041", "bach-1042", "bruch", "beethoven", "mendelssohn", "dvorak", "elgar", "glazunov", "saint-saens-3", "brahms", "tchaikovsky", "sibelius", "prokofiev-2", "wieniawski-2", "vieuxtemps-5", "lalo", "paganini-1"],
  viola: ["vanhal", "hoffmeister", "mozart-364", "rolla"],
  cello: ["haydn-1", "haydn-2", "saint-saens-1", "schumann", "tchaikovsky", "lalo", "dvorak", "elgar"],
  bass: ["hoffmeister-1", "dragonetti-3", "koussevitzky", "bottesini-1", "bottesini-2"],
  guitar: ["carulli", "vivaldi-93", "giuliani-1", "giuliani-2", "castelnuovo", "rodrigo"],
  harp: ["boieldieu", "dussek", "mozart-299", "renie", "parish-alvars", "glière"],
  piano: ["mozart-467", "mozart-466", "chopin-2", "chopin-1", "grieg", "beethoven-5", "brahms-1", "tchaikovsky-1", "rachmaninoff-2", "liszt-1"],
};

/** The instrument's concertos, sorted from easiest to hardest. */
export function rankedConcertos(instrument: InstrumentId): Solo[] {
  const list = concertos[instrument] ?? [];
  const order = easiestFirst[instrument] ?? [];
  return [...list].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}

export const concertos: Partial<Record<InstrumentId, Solo[]>> = {
  violin: [
    concerto("bruch", "Violin Concerto No. 1, Op. 26", "Max Bruch", "A lyrical, passionate concerto that many violinists learn early in their advanced study.", "Violin Concerto No.1, Op.26 (Bruch, Max)"),
    concerto("mendelssohn", "Violin Concerto in E minor, Op. 64", "Felix Mendelssohn", "A Romantic favorite that opens with one of the most famous violin melodies.", "Violin Concerto, Op.64 (Mendelssohn, Felix)"),
    concerto("beethoven", "Violin Concerto in D major, Op. 61", "Ludwig van Beethoven", "Lyrical and spacious, with a long orchestral opening before the soloist enters.", "Violin Concerto in D major, Op.61 (Beethoven, Ludwig van)"),
    concerto("brahms", "Violin Concerto in D major, Op. 77", "Johannes Brahms", "Rich and symphonic, with a famous oboe melody in the slow movement.", "Violin Concerto, Op.77 (Brahms, Johannes)"),
    concerto("tchaikovsky", "Violin Concerto in D major, Op. 35", "Pyotr Tchaikovsky", "A virtuoso Romantic concerto with a famous, energetic finale.", "Violin Concerto, Op.35 (Tchaikovsky, Pyotr)"),
    concerto("sibelius", "Violin Concerto in D minor, Op. 47", "Jean Sibelius", "A Nordic, demanding concerto with a long, singing first movement.", "Violin Concerto, Op.47 (Sibelius, Jean)"),
    concerto("bach-1041", "Violin Concerto in A minor, BWV 1041", "Johann Sebastian Bach", "A Baroque concerto with a famous slow movement.", "Violin Concerto in A minor, BWV 1041 (Bach, Johann Sebastian)"),
    concerto("bach-1042", "Violin Concerto in E major, BWV 1042", "Johann Sebastian Bach", "A bright Baroque concerto in the major key.", "Violin Concerto in E major, BWV 1042 (Bach, Johann Sebastian)"),
    concerto("lalo", "Symphonie espagnole, Op. 21", "Édouard Lalo", "A colorful, Spanish-flavored concerto in five movements.", "Symphonie Espagnole, Op.21 (Lalo, Édouard)"),
    concerto("wieniawski-2", "Violin Concerto No. 2, Op. 22", "Henri Wieniawski", "A showy Romantic concerto that displays virtuoso technique.", "Violin Concerto No.2, Op.22 (Wieniawski, Henri)"),
    concerto("vieuxtemps-5", "Violin Concerto No. 5, Op. 37", "Henri Vieuxtemps", "A large-scale Romantic concerto that demands strong technique.", "Violin Concerto No.5, Op.37 (Vieuxtemps, Henri)"),
    concerto("saint-saens-3", "Violin Concerto No. 3, Op. 61", "Camille Saint-Saëns", "A dramatic, Romantic concerto in three movements.", "Violin Concerto No.3, Op.61 (Saint-Saëns, Camille)"),
    concerto("dvorak", "Violin Concerto, Op. 53", "Antonín Dvořák", "A warm, folk-tinged concerto with a lively finale.", "Violin Concerto, Op.53 (Dvořák, Antonín)"),
    concerto("paganini-1", "Violin Concerto No. 1, Op. 6", "Niccolò Paganini", "A brilliant concerto that is a classic test of virtuoso technique.", "Violin Concerto No.1, Op.6 (Paganini, Niccolò)"),
    concerto("prokofiev-2", "Violin Concerto No. 2, Op. 63", "Sergei Prokofiev", "A bold, lyrical concerto from the 20th century.", "Violin Concerto No.2, Op.63 (Prokofiev, Sergey)"),
    concerto("elgar", "Violin Concerto, Op. 61", "Edward Elgar", "A noble, expressive English concerto.", "Violin Concerto, Op.61 (Elgar, Edward)"),
    concerto("glazunov", "Violin Concerto, Op. 82", "Alexander Glazunov", "A Romantic concerto with a famous, lively finale.", "Violin Concerto, Op.82 (Glazunov, Aleksandr)"),
    concerto("mozart-219", "Violin Concerto No. 5 in A major, K. 219", "Wolfgang Amadeus Mozart", "The best-known of Mozart's violin concertos, with a Classical elegance.", "Violin Concerto No.5 in A major, K.219 (Mozart, Wolfgang Amadeus)"),
  ],
  viola: [
    concerto("hoffmeister", "Viola Concerto in D major", "Franz Anton Hoffmeister", "A Classical viola concerto with a clear, singing solo part.", "Viola Concerto in D major (Hoffmeister, Franz Anton)"),
    concerto("rolla", "Viola Concerto in E", "Alessandro Rolla", "A Classical concerto for viola from one of the instrument's early virtuosos.", "Viola Concerto in E, BI 548 (Rolla, Alessandro)"),
    concerto("vanhal", "Viola Concerto in C major", "Johann Baptist Vanhal", "A Classical concerto that suits advanced viola students.", "Viola Concerto in C major (Vanhal, Johann Baptist)"),
    concerto("mozart-364", "Sinfonia concertante in E-flat major, K. 364", "Wolfgang Amadeus Mozart", "A concertante work for violin and viola with orchestra, one of Mozart's best-loved pieces.", "Sinfonia concertante in E-flat major, K.364/320d (Mozart, Wolfgang Amadeus)"),
  ],
  cello: [
    concerto("dvorak", "Cello Concerto in B minor, Op. 104", "Antonín Dvořák", "Often called the greatest cello concerto, big, warm, and full of memorable tunes.", "Cello Concerto, Op.104 (Dvořák, Antonín)"),
    concerto("elgar", "Cello Concerto in E minor, Op. 85", "Edward Elgar", "A deeply expressive concerto that begins with bold chords from the solo cello.", "Cello Concerto, Op.85 (Elgar, Edward)"),
    concerto("saint-saens-1", "Cello Concerto No. 1, Op. 33", "Camille Saint-Saëns", "Dramatic and brilliant, played as one flowing piece.", "Cello Concerto No.1, Op.33 (Saint-Saëns, Camille)"),
    concerto("schumann", "Cello Concerto in A minor, Op. 129", "Robert Schumann", "A lyrical Romantic concerto with three linked movements.", "Cello Concerto, Op.129 (Schumann, Robert)"),
    concerto("haydn-1", "Cello Concerto No. 1 in C major, Hob. VIIb:1", "Joseph Haydn", "A bright Classical concerto that was lost for nearly two centuries and found in 1961.", "Cello Concerto No.1 in C major, Hob.VIIb:1 (Haydn, Joseph)"),
    concerto("haydn-2", "Cello Concerto No. 2 in D major, Hob. VIIb:2", "Joseph Haydn", "A Classical concerto that many cellists study after the first Haydn concerto.", "Cello Concerto No.2 in D major, Hob.VIIb:2 (Haydn, Joseph)"),
    concerto("lalo", "Cello Concerto in D minor", "Édouard Lalo", "A passionate French concerto with a dramatic first movement.", "Cello Concerto in D minor (Lalo, Edouard)"),
    concerto("tchaikovsky", "Variations on a Rococo Theme, Op. 33", "Pyotr Tchaikovsky", "A set of variations for cello and orchestra with a graceful, old-world style.", "Variations on a Rococo Theme, Op.33 (Tchaikovsky, Pyotr)"),
  ],
  bass: [
    concerto("bottesini-2", "Double Bass Concerto No. 2 in B minor", "Giovanni Bottesini", "The best-known double bass concerto, written by the instrument's great virtuoso.", "Double Bass Concerto No.2 in B minor (Bottesini, Giovanni)"),
    concerto("bottesini-1", "Double Bass Concerto No. 1 in F-sharp minor", "Giovanni Bottesini", "An early Bottesini concerto that shows off the bass's lyrical and virtuoso sides.", "Double Bass Concerto No.1 in F-sharp minor (Bottesini, Giovanni)"),
    concerto("dragonetti-3", "Double Bass Concerto No. 3 in A major, D. 400", "Domenico Dragonetti", "A classic concerto from one of the most celebrated bassists of his era.", "Double Bass Concerto No.3 in A Major, D400 (Dragonetti, Domenico)"),
    concerto("hoffmeister-1", "Double Bass Concerto No. 1 in D major", "Franz Anton Hoffmeister", "A Classical concerto written for the double bass.", "Double Bass Concerto No.1 in D major (Hoffmeister, Franz Anton)"),
    concerto("koussevitzky", "Double Bass Concerto, Op. 3", "Serge Koussevitzky", "A Romantic concerto by the famous conductor, who began as a bassist.", "Double Bass Concerto, Op.3 (Koussevitzky, Serge)"),
  ],
  guitar: [
    concerto("giuliani-1", "Guitar Concerto No. 1, Op. 30", "Mauro Giuliani", "A graceful Classical-era concerto for guitar and orchestra.", "Guitar Concerto No.1, Op.30 (Giuliani, Mauro)"),
    concerto("giuliani-2", "Guitar Concerto No. 2, Op. 36", "Mauro Giuliani", "A second concerto by Giuliani, with a bright, Classical character.", "Guitar Concerto No.2, Op.36 (Giuliani, Mauro)"),
    concerto("carulli", "Guitar Concerto in A major, Op. 8", "Ferdinando Carulli", "An early Romantic guitar concerto that is approachable for advanced students.", "Guitar Concerto in A major, Op.8 (Carulli, Ferdinando)"),
    concerto("castelnuovo", "Guitar Concerto No. 1, Op. 99", "Mario Castelnuovo-Tedesco", "A colorful 20th-century concerto with a Mediterranean feel.", "Guitar Concerto No.1, Op.99 (Castelnuovo-Tedesco, Mario)"),
    concerto("vivaldi-93", "Concerto for Guitar in D major, RV 93", "Antonio Vivaldi", "A Baroque concerto that is often played on guitar.", "Concerto for Guitar in D Major RV 93 (Vivaldi, Antonio)"),
    concerto("rodrigo", "Concierto de Aranjuez", "Joaquín Rodrigo", "The most famous guitar concerto, with a celebrated slow movement. Still under copyright, so it links to Wikipedia instead of IMSLP.", "", "https://en.wikipedia.org/wiki/Concierto_de_Aranjuez"),
  ],
  harp: [
    concerto("mozart-299", "Concerto for Flute and Harp, K. 299", "Wolfgang Amadeus Mozart", "The classic concerto for harp, written for a flutist and a harpist.", "Concerto for Flute and Harp, K.299 (Mozart, Wolfgang Amadeus)"),
    concerto("boieldieu", "Harp Concerto in C major", "François Adrien Boieldieu", "A Classical harp concerto from a leading French opera composer.", "Harp Concerto in C major (Boieldieu, François Adrien)"),
    concerto("dussek", "Harp Concerto, Op. 15", "Jan Ladislav Dussek", "An early Classical harp concerto that has become a staple of the repertoire.", "Harp Concerto, Op.15 (Dussek, Jan Ladislav)"),
    concerto("parish-alvars", "Harp Concerto in G minor, Op. 81", "Elias Parish-Alvars", "A virtuoso Romantic concerto by one of the 19th century's great harpists.", "Harp Concerto in G minor, Op.81 (Parish-Alvars, Elias)"),
    concerto("glière", "Harp Concerto, Op. 74", "Reinhold Glière", "A Romantic concerto that stretches the harp's colors and range.", "Harp Concerto, Op.74 (Glière, Reinhold)"),
    concerto("renie", "Harp Concerto", "Henriette Renié", "A concerto by one of the most influential harpists of the 20th century.", "Harp Concerto (Renié, Henriette)"),
  ],
  piano: [
    concerto("mozart-466", "Piano Concerto No. 20 in D minor, K. 466", "Wolfgang Amadeus Mozart", "A dark, dramatic Mozart concerto that influenced the Romantic era.", "Piano Concerto No.20 in D minor, K.466 (Mozart, Wolfgang Amadeus)"),
    concerto("mozart-467", "Piano Concerto No. 21 in C major, K. 467", "Wolfgang Amadeus Mozart", "A bright, graceful Mozart concerto, famous for its slow movement.", "Piano Concerto No.21 in C major, K.467 (Mozart, Wolfgang Amadeus)"),
    concerto("beethoven-5", "Piano Concerto No. 5, Op. 73", "Ludwig van Beethoven", "The \"Emperor\" concerto, a grand, heroic work.", "Piano Concerto No.5, Op.73 (Beethoven, Ludwig van)"),
    concerto("chopin-1", "Piano Concerto No. 1, Op. 11", "Frédéric Chopin", "A lyrical Romantic concerto with a famous, singing slow movement.", "Piano Concerto No.1, Op.11 (Chopin, Frédéric)"),
    concerto("chopin-2", "Piano Concerto No. 2, Op. 21", "Frédéric Chopin", "A romantic concerto with a dreamy slow movement.", "Piano Concerto No.2, Op.21 (Chopin, Frédéric)"),
    concerto("grieg", "Piano Concerto in A minor, Op. 16", "Edvard Grieg", "A popular Romantic concerto with a famous opening.", "Piano Concerto, Op.16 (Grieg, Edvard)"),
    concerto("liszt-1", "Piano Concerto No. 1, S. 124", "Franz Liszt", "A virtuoso concerto in one flowing movement.", "Piano Concerto No.1, S.124 (Liszt, Franz)"),
    concerto("tchaikovsky-1", "Piano Concerto No. 1 in B-flat minor, Op. 23", "Pyotr Tchaikovsky", "A bold, famous Romantic concerto with a big opening theme.", "Piano Concerto No.1, Op.23 (Tchaikovsky, Pyotr)"),
    concerto("rachmaninoff-2", "Piano Concerto No. 2 in C minor, Op. 18", "Sergei Rachmaninoff", "A lush Romantic concerto that is one of the most popular ever written.", "Piano Concerto No.2, Op.18 (Rachmaninoff, Sergei)"),
    concerto("brahms-1", "Piano Concerto No. 1 in D minor, Op. 15", "Johannes Brahms", "A large, serious Romantic concerto.", "Piano Concerto No.1, Op.15 (Brahms, Johannes)"),
  ],
};
