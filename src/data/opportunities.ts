export type DsoConcert = {
  id: string;
  title: string;
  /** Shown to the visitor, for example "Jan 14–15, 2027". */
  dates: string;
  /** Last performance day (YYYY-MM-DD). The concert disappears after this day. */
  last: string;
  times: string;
  detail: string;
  tag: "Classical" | "Holiday" | "Family" | "Film" | "Opera & choral" | "Organ";
};

export type YouthOrchestra = {
  id: string;
  name: string;
  short: string;
  blurb: string;
  who: string;
  groups: string;
  audition: string;
  status: string;
  site: string;
  auditionUrl: string;
};

export const dsoInfo = {
  calendarUrl: "https://www.dallassymphony.org/concerts-and-events/calendar/",
  seasonUrl: "https://www.dallassymphony.org/2026-27-season-at-a-glance/",
  venue: "Morton H. Meyerson Symphony Center, 2301 Flora St., Dallas, TX 75201",
  phone: "214.849.4376",
  checked: "December 2026",
};

/** Programs from the DSO 2026/27 season, from December 2026 on. */
export const dsoConcerts: DsoConcert[] = [
  {
    id: "holidays",
    title: "Holidays with the DSO",
    dates: "Dec 11–13 and 17–20, 2026",
    last: "2026-12-20",
    times: "7:30 pm on Dec 11, 12, 17, 18, 19. 2:00 pm on Dec 12, 13, 19, 20.",
    detail: "The most wonderful time of the year at the Meyerson, with seasonal favorites brought to life by the DSO.",
    tag: "Holiday",
  },
  {
    id: "family-holidays",
    title: "Family Holidays with the DSO",
    dates: "Dec 12, 2026",
    last: "2026-12-12",
    times: "11:00 am",
    detail: "A kid-friendly, one-hour concert of holiday classics, with a sing-along and a visit from Saint Nick.",
    tag: "Family",
  },
  {
    id: "brassy",
    title: "Brassy Holidays",
    dates: "Dec 15, 2026",
    last: "2026-12-15",
    times: "7:30 pm",
    detail: "The DSO brass, percussion, and organ in a bold holiday program.",
    tag: "Holiday",
  },
  {
    id: "nye",
    title: "New Year’s Eve with the DSO",
    dates: "Dec 31, 2026",
    last: "2026-12-31",
    times: "7:30 pm",
    detail: "Assistant Conductor Shira Samuels-Shragg leads an elegant evening of music to welcome 2027.",
    tag: "Classical",
  },
  {
    id: "brahms-mozart",
    title: "Brahms & Mozart with David Buck & Emily Levin",
    dates: "Jan 14–15, 2027",
    last: "2027-01-15",
    times: "7:30 pm",
    detail:
      "Brahms’s Symphony No. 1, plus two DSO principals, flutist David Buck and harpist Emily Levin, in Mozart’s Concerto for Flute and Harp.",
    tag: "Classical",
  },
  {
    id: "schumann-brahms",
    title: "Schumann & Brahms with Randall Goosby",
    dates: "Jan 22–24, 2027",
    last: "2027-01-24",
    times: "7:30 pm on Jan 22 and 23. 2:00 pm on Jan 24.",
    detail: "Violinist Randall Goosby plays Brahms’s Violin Concerto. Schumann’s Symphony No. 1 closes the program.",
    tag: "Classical",
  },
  {
    id: "strauss-liszt",
    title: "Strauss & Liszt with Jean-Yves Thibaudet",
    dates: "Feb 4 and 6–7, 2027",
    last: "2027-02-07",
    times: "7:30 pm on Feb 4 and 6. 2:00 pm on Feb 7.",
    detail: "Pianist Jean-Yves Thibaudet plays Liszt’s Piano Concerto No. 2, with waltzes by Richard and Johann Strauss.",
    tag: "Classical",
  },
  {
    id: "john-passion",
    title: "Bach’s St. John Passion",
    dates: "Feb 12–13, 2027",
    last: "2027-02-13",
    times: "7:30 pm",
    detail: "Music Director Fabio Luisi leads the Dallas Symphony Orchestra and Chorus in Bach’s great Passion.",
    tag: "Opera & choral",
  },
  {
    id: "up",
    title: "Disney and Pixar’s UP in Concert",
    dates: "Feb 26–28, 2027",
    last: "2027-02-28",
    times: "7:30 pm on Feb 26 and 27. 2:00 pm on Feb 28.",
    detail: "The DSO plays Michael Giacchino’s Oscar-winning score live while the film plays on the big screen.",
    tag: "Film",
  },
  {
    id: "sibelius-brahms-vw",
    title: "Sibelius, Brahms & Vaughan Williams",
    dates: "Mar 5–7, 2027",
    last: "2027-03-07",
    times: "7:30 pm on Mar 5 and 6. 2:00 pm on Mar 7.",
    detail: "Sibelius sends the imagination soaring with music of fire and ice, while Vaughan Williams and Brahms offer moments of mystery.",
    tag: "Classical",
  },
  {
    id: "bernstein-dvorak",
    title: "Bernstein & Dvořák",
    dates: "Mar 11 and 13–14, 2027",
    last: "2027-03-14",
    times: "7:30 pm on Mar 11 and 13. 2:00 pm on Mar 14.",
    detail:
      "Cellist Tommy Mesa in the world premiere of Michael Abels’s Cello Concerto, dances from Bernstein’s On the Town, and Dvořák’s Symphony No. 8.",
    tag: "Classical",
  },
  {
    id: "don-giovanni",
    title: "Mozart’s Don Giovanni",
    dates: "Mar 26 and 28, 2027",
    last: "2027-03-28",
    times: "7:30 pm on Mar 26. 2:00 pm on Mar 28.",
    detail: "Fabio Luisi leads an opera-in-concert performance of Mozart’s dark comedy with an all-star cast of singers.",
    tag: "Opera & choral",
  },
  {
    id: "mahler-mutter",
    title: "Mahler’s Symphony No. 1 & Anne-Sophie Mutter",
    dates: "Apr 2–3, 2027",
    last: "2027-04-03",
    times: "7:30 pm",
    detail:
      "Violinist Anne-Sophie Mutter, violist Muriel Razavi, and cellist Kian Soltani give the world premiere of Golfam Khayam’s Triple Concerto. Mahler’s Symphony No. 1 follows.",
    tag: "Classical",
  },
  {
    id: "mahler-brunch",
    title: "Mahler’s Symphony No. 1 (brunch concert)",
    dates: "Apr 4, 2027",
    last: "2027-04-04",
    times: "2:00 pm",
    detail: "A one-hour concert with no intermission. Come early and enjoy brunch before it begins.",
    tag: "Classical",
  },
  {
    id: "chan-prokofiev",
    title: "Elim Chan Conducts Prokofiev",
    dates: "Apr 9–11, 2027",
    last: "2027-04-11",
    times: "7:30 pm on Apr 9 and 10. 2:00 pm on Apr 11.",
    detail:
      "Pianist Aristo Sham, the 2025 Van Cliburn gold medalist, plays Prokofiev’s Piano Concerto No. 2. Lutosławski’s Concerto for Orchestra is also on the program.",
    tag: "Classical",
  },
  {
    id: "mendelssohn-beethoven",
    title: "Mendelssohn & Beethoven with Alexander Kerr",
    dates: "Apr 22–24, 2027",
    last: "2027-04-24",
    times: "7:30 pm",
    detail: "DSO Concertmaster Alexander Kerr is the featured soloist in a program of Mendelssohn and Beethoven.",
    tag: "Classical",
  },
  {
    id: "organ-recital",
    title: "Organ Recital: Raúl Prieto Ramírez",
    dates: "Apr 25, 2027",
    last: "2027-04-25",
    times: "2:00 pm",
    detail: "The Spanish organist plays a program of organ favorites on the Lay Family Concert Organ.",
    tag: "Organ",
  },
  {
    id: "malkki",
    title: "Susanna Mälkki Conducts Sibelius & Beethoven",
    dates: "Apr 30 – May 2, 2027",
    last: "2027-05-02",
    times: "7:30 pm on Apr 30 and May 1. 2:00 pm on May 2.",
    detail: "Susanna Mälkki conducts the DSO for the first time in works by Sibelius and Beethoven.",
    tag: "Classical",
  },
  {
    id: "barbie",
    title: "Barbie The Movie: In Concert",
    dates: "May 7–9, 2027",
    last: "2027-05-09",
    times: "7:30 pm on May 7 and 8. 2:00 pm on May 9.",
    detail: "The full film with the DSO playing both the score and the songs from the soundtrack.",
    tag: "Film",
  },
  {
    id: "strauss-scriabin",
    title: "Strauss & Scriabin with Daniil Trifonov",
    dates: "May 14–16, 2027",
    last: "2027-05-16",
    times: "7:30 pm on May 14 and 15. 2:00 pm on May 16.",
    detail: "Pianist Daniil Trifonov plays Scriabin, and Strauss takes the orchestra on an adventure through the Alps.",
    tag: "Classical",
  },
  {
    id: "grieg-saint-saens",
    title: "Grieg & Saint-Saëns",
    dates: "May 27–29, 2027",
    last: "2027-05-29",
    times: "7:30 pm",
    detail: "Saint-Saëns’s final symphony brings in the full power of the pipe organ. Grieg’s music is a love letter to Norway.",
    tag: "Classical",
  },
];

export const youthOrchestras: YouthOrchestra[] = [
  {
    id: "gdyo",
    name: "Greater Dallas Youth Orchestra (GDYO)",
    short: "GDYO",
    blurb:
      "Founded in 1972, GDYO has grown from one orchestra of 35 players into a program of more than 500 young musicians from over 150 schools. Participation is tuition-based, and financial assistance is available, so no qualified student is turned away for financial need.",
    who: "Ages 6 to 18. Strings, winds, brass, percussion, harp, piano (Wind Symphony only), and jazz.",
    groups:
      "Greater Dallas Youth Orchestra, Philharmonic, Sinfonietta, Dallas String Ensemble, Young Performers Orchestra, Wind Symphony, Flute Choir, Clarinet Choir, and the GDYO Jazz Combo and Jazz Orchestra.",
    audition:
      "By video, recorded in one take: scales, orchestral excerpts if required, and a 2 to 5 minute solo with no accompanist. Upload it to YouTube as Public or Unlisted and submit the link with the application.",
    status:
      "Auditions for 2026–27 have closed. Watch the GDYO website for the 2027–28 audition dates and requirements.",
    site: "https://gdyo.org/",
    auditionUrl: "https://gdyo.org/join-2/",
  },
  {
    id: "daayo",
    name: "Dallas Asian American Youth Orchestra (DAAYO)",
    short: "DAAYO",
    blurb:
      "Founded in 1998, DAAYO gives students across north Texas a place to play classical music in an orchestra. The repertoire is mostly Western classical, with pieces from China, Japan, Korea, and other East Asian traditions too. The orchestra is open to everyone.",
    who: "String and wind players across north Texas. Applicants should be in their school orchestra or band program unless one is unavailable.",
    groups:
      "String Explorers (about 1 to 2 years of playing), Junior Strings (2 to 4 years), Concert Strings (4 or more years), Philharmonic Orchestra (strings and winds), Symphony Orchestra (the most advanced), and a Chamber Ensemble. Rehearsals are on Sundays in Plano.",
    audition:
      "By video, with a $25 non-refundable audition fee. Fill in the registration form, upload one unedited video to YouTube, and email the public link. Keep your upper body, both hands, and your instrument in view.",
    status:
      "Auditions for fall 2027 open in February 2027. DAAYO also has a few open spots for students who want to join right away. Contact them first to check availability.",
    site: "https://daayo.org/",
    auditionUrl: "https://daayo.org/audition/",
  },
  {
    id: "gntyo",
    name: "Greater North Texas Youth Orchestra (GNTYO)",
    short: "GNTYO",
    blurb:
      "Based in McKinney, GNTYO runs three full orchestras for students who want to learn major symphonic works. Players are chosen on skill, not age. Participation is tuition-based. Spring semester tuition is $360 to $425, and the audition fee is $35.",
    who: "Typically grades 6 to 12. Philharmonic is usually grades 6 to 10, Symphony grades 8 to 12, and Young Artist is for advanced high school players, up to grade 12.",
    groups:
      "Philharmonic Orchestra (intermediate), Symphony Orchestra (intermediate to advanced), and Young Artist Orchestra (advanced). A chamber music program is open to Young Artist and Symphony players. Rehearsals are on Sunday afternoons.",
    audition:
      "By video. Register and pay the $35 audition fee, then GNTYO emails you an audition packet. It asks for scales, a solo of your choice, and set orchestral excerpts. Record each part unedited, with your face visible.",
    status:
      "Spring 2027 auditions are open now. Register by December 15 and submit your video by January 3. Open spots include all strings in Young Artist and Symphony, and double bass in Philharmonic.",
    site: "https://www.gntyo.org/",
    auditionUrl: "https://www.gntyo.org/2026-2027-spring-auditions.html",
  },
];
