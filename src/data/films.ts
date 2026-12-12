export interface Director {
  readonly name: string;
  readonly account: string;
}

export interface StudioAbout {
  readonly agency: string;
  readonly founders: string;
}

export interface StudioConfig {
  readonly name: string;
  readonly email: string;
  readonly instagram: string;
  readonly directors: readonly Director[];
  readonly role: string;
  readonly bio: string;
  readonly about: StudioAbout;
  readonly contactStill: StillName;
  readonly contactFilm: string;
}

export interface Film {
  readonly slug: string;
  readonly video: string;
  readonly artist: string;
  readonly song: string;
  readonly suffix?: string;
  readonly director: string;
  readonly date: string;
  readonly duration: string;
  readonly onYouTube?: boolean;
  readonly position: string;
  readonly mobile?: string;
  readonly production: string;
  readonly productionMobile?: string;
  readonly poster: StillName;
  readonly posterPosition?: string;
}

export const STILL_DIMENSIONS = {
  'counting-gems-production': { width: 1076, height: 720 },
  'counting-gems': { width: 1024, height: 685 },
  'one-call-away-production': { width: 956, height: 720 },
  'one-call-away-table': { width: 956, height: 720 },
  'one-call-away': { width: 1600, height: 1198 },
  'said-and-done-portrait': { width: 1280, height: 720 },
  'said-and-done-production': { width: 1280, height: 720 },
  'said-and-done': { width: 1280, height: 720 },
  'sifar-safar-production': { width: 956, height: 720 },
  'sifar-safar': { width: 1590, height: 1206 },
  'softly-production': { width: 1280, height: 720 },
  'softly': { width: 1024, height: 581 },
  'top-fella-production': { width: 912, height: 720 },
  'top-fella': { width: 1600, height: 1065 },
  'winning-speech-production': { width: 1280, height: 720 },
  'winning-speech': { width: 1024, height: 617 },
} as const;

export type StillName = keyof typeof STILL_DIMENSIONS;

export const studio: StudioConfig = {
  name: 'Brownwest Originals',
  email: 'brownwestmedia@gmail.com',
  instagram: 'brownwestoriginals',
  directors: [
    { name: 'Mani Mallhi', account: 'mani.mallhi' },
  ],
  role: 'Direction, production & editing',
  bio: 'Collaborators include Karan Aujla, Arjan Dhillon, Amrinder Gill, Josh Brar, Rehaan Records, Brown Studios, Panj-aab Records.',
  about: {
    agency:
      'Brownwest Originals is a Vancouver-based media agency specializing in video production, creative direction and artist branding.',
    founders: 'Founded by brothers Qarn Mallhi and Mani Mallhi.',
  },
  contactStill: 'one-call-away-table',
  contactFilm: 'one-call-away',
};

export const films: readonly Film[] = [
  {
    slug: 'sifar-safar',
    video: 'TU1HQnU_9ME',
    artist: 'Karan Aujla',
    song: 'Sifar Safar',
    director: 'Qarn Mallhi',
    date: '2024-10-18T04:30:10-07:00',
    duration: 'PT3M4S',
    position: '50% 50%',
    mobile: '46% 50%',
    production: '47% 37%',
    poster: 'sifar-safar',
    posterPosition: '50% 55%',
  },
  {
    slug: 'top-fella',
    video: 'V1aGtu68hC4',
    artist: 'Karan Aujla',
    song: 'Top Fella',
    director: 'Mani Mallhi',
    date: '2026-04-30T04:29:46-07:00',
    duration: 'PT3M18S',
    position: '64% 50%',
    mobile: '65% 50%',
    production: '50% 41%',
    productionMobile: '76% 41%',
    poster: 'top-fella',
    posterPosition: '50% 49%',
  },
  {
    slug: 'one-call-away',
    video: 'r8lVDl85qyE',
    artist: 'Arjan Dhillon',
    song: 'One Call Away',
    suffix: 'feat. Jazzy B',
    director: 'Mani Mallhi',
    date: '2026-05-28T05:30:07-07:00',
    duration: 'PT2M22S',
    position: '50% 30%',
    mobile: '49% 36%',
    production: '50% 32%',
    poster: 'one-call-away',
    posterPosition: '50% 28%',
  },
  {
    slug: 'said-and-done',
    video: 'mD_IvsomgLc',
    artist: 'Arjan Dhillon',
    song: 'Said & Done',
    suffix: 'Qarn Mallhi',
    director: 'Mani Mallhi',
    date: '2026-10-05T21:30:06-07:00',
    duration: 'PT3M13S',
    onYouTube: true,
    position: '50% 58%',
    mobile: '43% 50%',
    production: '50% 55%',
    poster: 'said-and-done-portrait',
  },
  {
    slug: 'winning-speech',
    video: 'vsWxs1tuwDk',
    artist: 'Karan Aujla',
    song: 'Winning Speech',
    director: 'Qarn Mallhi',
    date: '2024-05-16T05:30:03-07:00',
    duration: 'PT3M58S',
    position: '48% 50%',
    mobile: '48% 52%',
    production: '48% 40%',
    poster: 'winning-speech',
    posterPosition: '48% 50%',
  },
  {
    slug: 'softly',
    video: 'cWMxCE2HTag',
    artist: 'Karan Aujla',
    song: 'Softly',
    director: 'Qarn Mallhi',
    date: '2023-10-23T05:30:09-07:00',
    duration: 'PT2M51S',
    position: '53% 36%',
    mobile: '53% 35%',
    production: '50% 42%',
    poster: 'softly',
    posterPosition: '53% 36%',
  },
  {
    slug: 'counting-gems',
    video: 'XbsShkWWMV0',
    artist: 'Arjan Dhillon',
    song: 'Counting Gems',
    director: 'Mani Mallhi',
    date: '2026-07-21T05:30:02-07:00',
    duration: 'PT3M56S',
    position: '50% 50%',
    mobile: '50% 52%',
    production: '50% 35%',
    poster: 'counting-gems',
    posterPosition: '50% 50%',
  },
];

export const productionFilms: readonly Film[] = [...films].sort(
  (a, b) => Date.parse(b.date) - Date.parse(a.date),
);

export const NAV_ITEMS = [
  { label: 'director', to: '/' },
  { label: 'producer', to: '/producer' },
  { label: 'about', to: '/about' },
  { label: 'contact', to: '/bio' },
] as const;

export const filmDisplayTitle = (film: Film): string =>
  `${film.artist} "${film.song}"${film.suffix ? ` ${film.suffix}` : ''}`;

export const youtubeWatchUrl = (videoId: string): string =>
  `https://www.youtube.com/watch?v=${videoId}`;

export const youtubePlaylistUrl = (): string =>
  `https://www.youtube.com/watch_videos?video_ids=${films.map((f) => f.video).join(',')}`;

export const instagramUrl = (handle: string): string =>
  `https://www.instagram.com/${handle}/`;

export const contactMailtoUrl = (): string =>
  `mailto:${studio.email}?subject=${encodeURIComponent(`${studio.name} Inquiry`)}`;

export const stillSrc = (name: StillName): string =>
  `/assets/stills/${name}.webp`;

export const filmCredits = (film: Film): string =>
  `${filmDisplayTitle(film)}. Directed by ${film.director}. Video production by ${studio.name}.`;

export const findFilmBySlug = (slug: string | undefined): Film | undefined =>
  films.find((film) => film.slug === slug);
