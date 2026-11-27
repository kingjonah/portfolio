// Selected press, newest first. Taken from the press and bibliography section of the 2026 CV.
// DRAFT selection: Jonah picks the final list. Add a `url` where a stable link exists.
export interface PressItem { year: number; title: string; outlet: string; author?: string; url?: string }

export const press: PressItem[] = [
  { year: 2025, title: 'Honey Fungus', outlet: 'Voices of VR, episode 1549', author: 'Kent Bye' },
  { year: 2025, title: 'Honey Fungus: AI and Immersive Tech', outlet: 'Associated Press, AP Campus Insights' },
  { year: 2025, title: 'British and Nordic Films Lead the European Surge at SXSW', outlet: 'Cineuropa', author: 'Martin Kudláč' },
  { year: 2025, title: 'SXSW 2025 Lineup', outlet: 'Variety', author: 'Selome Hailu and Adam B. Vary' },
  { year: 2025, title: 'Dancing with AI: How Next-Gen Game Designers Are Taking the Lead', outlet: 'Design Observer', author: 'Baxstar Jonmarie Ferguson' },
  { year: 2024, title: 'Art Spiel Picks: Art and Technology NYC Exhibitions', outlet: 'Art Spiel', author: 'Michele Jaslow' },
  { year: 2024, title: 'Member Spotlight: Jonah King', outlet: 'New Media Caucus', author: 'JLS Gangwisch' },
  { year: 2022, title: 'How Derek Wiggins Is Supporting Artists as the Co-Founder of Guilty by Association', outlet: 'Complex Style', author: 'Takanash Lei' },
  { year: 2021, title: "Iarlaith Ní Fheorais' Speech Sounds", outlet: 'Culture File, Lyric FM', author: 'Luke Clancy' },
  { year: 2021, title: 'Is There Golf in Heaven?', outlet: 'Sixty Inches From Center', url: 'https://sixtyinchesfromcenter.org/is-there-golf-in-heaven-sarah-aziz-and-adam-farcus-in-discussion-on-jonah-kings-exhibition-how-the-west-was-won/' },
  { year: 2021, title: 'Jonah King: How The West Was Won', outlet: 'Northern Public Radio' },
  { year: 2021, title: 'Jonah King: How The West Was Won', outlet: 'Chicago Gallery News' },
  { year: 2021, title: '21 Artists to Watch in 2021', outlet: 'Ante Mag', author: 'Audra Lambert' },
  { year: 2020, title: 'How Has Desire Evolved in the Digital Age?', outlet: 'artnet', author: 'Caroline Goldstein' },
  { year: 2019, title: 'Datebook: Gallery Show Embraces Technology And Its Complications', outlet: 'NPR', author: 'Laura Kennedy' },
  { year: 2019, title: "Bodies of Water review: Sly meditation on life, art and what's left behind", outlet: 'The Irish Times', author: 'Peter Crawley' },
  { year: 2018, title: 'Feature', outlet: 'Sight-Specific', author: 'Anthony Hamilton' },
  { year: 2018, title: 'Leisure Sports', outlet: 'Mousse Magazine' },
  { year: 2018, title: 'Sights and Sounds of Ireland Today', outlet: 'The Washington Post' },
  { year: 2018, title: 'Feature', outlet: 'Fast Company', author: 'KC Ifeanyi' },
  { year: 2018, title: 'Feature', outlet: 'Vogue', author: 'Lauren Sanchez' },
  { year: 2017, title: 'A-Plus', outlet: 'Artforum', author: 'Kat Herriman' },
  { year: 2017, title: 'Jonah King, All My Friends Are in the Cloud', outlet: 'Paris Art Now', author: 'Isabelle Henricot' },
  { year: 2012, title: 'The Temple of Psychic Youth', outlet: 'The Irish Times', author: 'Adrian Dunne' },
];
