export interface CollaboratorGroup {
  readonly label: string;
  readonly items: readonly string[];
}

export interface StudioAbout {
  readonly agency: string;
  readonly founders: string;
  readonly highlights: readonly string[];
  readonly collaborators: readonly CollaboratorGroup[];
}

export interface StudioConfig {
  readonly name: string;
  readonly email: string;
  readonly instagram: string;
  readonly instagramDisplay: string;
  readonly about: StudioAbout;
}

export interface Film {
  readonly slug: string;
  readonly video: string;
  readonly artist: string;
  readonly song: string;
  readonly suffix?: string;
  readonly displayTitle?: string;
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
  readonly noZoom?: boolean;
}

export const STILL_DIMENSIONS = {
  'bachke-bachke-production': { width: 1280, height: 629 },
  'bachke-bachke': { width: 1024, height: 507 },
  'blooming-production': { width: 956, height: 720 },
  'blooming': { width: 1018, height: 766 },
  'coachella-documentary-production': { width: 1280, height: 720 },
  'coachella-documentary': { width: 1024, height: 581 },
  'counting-gems-production': { width: 1076, height: 720 },
  'counting-gems': { width: 1024, height: 685 },
  'enigma-production': { width: 1076, height: 720 },
  'enigma': { width: 1020, height: 688 },
  'fallin-apart-production': { width: 956, height: 720 },
  'fallin-apart': { width: 1024, height: 767 },
  'idk-how-production': { width: 1280, height: 720 },
  'idk-how': { width: 833, height: 471 },
  'on-top-production': { width: 956, height: 720 },
  'on-top': { width: 1018, height: 573 },
  'one-call-away-production': { width: 956, height: 720 },
  'one-call-away': { width: 1024, height: 771 },
  'rawalpindi-production': { width: 1031, height: 720 },
  'rawalpindi': { width: 1020, height: 714 },
  'said-and-done-production': { width: 1280, height: 720 },
  'said-and-done': { width: 1024, height: 579 },
  'sifar-safar-production': { width: 956, height: 720 },
  'sifar-safar': { width: 1024, height: 776 },
  'softly-production': { width: 1280, height: 720 },
  'softly': { width: 1024, height: 581 },
  'spotify-gal-baat-production': { width: 1280, height: 609 },
  'spotify-gal-baat': { width: 1280, height: 720 },
  'take-it-easy-production': { width: 1280, height: 720 },
  'take-it-easy': { width: 1024, height: 584 },
  'that-girl-production': { width: 1280, height: 720 },
  'that-girl': { width: 1019, height: 574 },
  'top-fella-production': { width: 912, height: 720 },
  'top-fella': { width: 1024, height: 681 },
  'top-g-production': { width: 1161, height: 720 },
  'top-g': { width: 1024, height: 738 },
  'wavy-production': { width: 1280, height: 720 },
  'wavy': { width: 1016, height: 577 },
  'who-they-production': { width: 1280, height: 720 },
  'who-they': { width: 1024, height: 577 },
  'winning-speech-production': { width: 1280, height: 720 },
  'winning-speech': { width: 1024, height: 617 },
  'wytb-production': { width: 1280, height: 720 },
  'wytb': { width: 1024, height: 584 },
  'yeah-naah-production': { width: 1280, height: 720 },
  'yeah-naah': { width: 1024, height: 584 },
} as const;

export type StillName = keyof typeof STILL_DIMENSIONS;

export const STILL_VERSIONS: Record<StillName, string> = {
  'bachke-bachke-production': '80a90a6f',
  'bachke-bachke': '912dd78c',
  'blooming-production': '88c446ef',
  'blooming': '9350b2d5',
  'coachella-documentary-production': '60eb6de2',
  'coachella-documentary': '6578cce6',
  'counting-gems-production': 'f9acfa39',
  'counting-gems': '4221afc9',
  'enigma-production': 'ac8b035a',
  'enigma': '891988d7',
  'fallin-apart-production': '5af79503',
  'fallin-apart': 'ce20ff5d',
  'idk-how-production': '380b36e4',
  'idk-how': '7069e43d',
  'on-top-production': 'ca448f58',
  'on-top': '0f19e248',
  'one-call-away-production': '4216bd81',
  'one-call-away': '2a14fbea',
  'rawalpindi-production': '1c8d632b',
  'rawalpindi': 'b3f2fdbb',
  'said-and-done-production': '94fab4ae',
  'said-and-done': '6e4f7460',
  'sifar-safar-production': '4c2e23a6',
  'sifar-safar': 'dac05b22',
  'softly-production': '86785c93',
  'softly': 'd0ff8c4c',
  'spotify-gal-baat-production': '50d1d89d',
  'spotify-gal-baat': '61a39fc6',
  'take-it-easy-production': 'ef3217cc',
  'take-it-easy': '37285496',
  'that-girl-production': 'be798c28',
  'that-girl': 'ad534ea0',
  'top-fella-production': 'cae2d7c2',
  'top-fella': '1df86ff7',
  'top-g-production': 'ca3cdab1',
  'top-g': '3708e4e8',
  'wavy-production': 'd03a5b96',
  'wavy': '4d398908',
  'who-they-production': '241f1060',
  'who-they': 'ec4eedc2',
  'winning-speech-production': 'd448e4b8',
  'winning-speech': '80655ec1',
  'wytb-production': 'd88102cc',
  'wytb': 'b9659623',
  'yeah-naah-production': 'a16c7348',
  'yeah-naah': 'b1c8230c',
};

export const studio: StudioConfig = {
  name: 'Brownwest Originals',
  email: 'brownwestmedia@gmail.com',
  instagram: 'BrownwestOriginals',
  instagramDisplay: 'Instagram.com/BrownwestOriginals',
  about: {
    agency:
      'Brownwest Originals is a Vancouver-based media agency specializing in video production, creative direction and artist branding.',
    founders: 'Founded by brothers Qarn Mallhi and Mani Mallhi.',
    highlights: [
      'The biggest creative agency in Punjabi music.',
      'Over 3.2 billion views on YouTube.',
    ],
    collaborators: [
      {
        label: 'Artists',
        items: [
          'Diljit Dosanjh',
          'Karan Aujla',
          'Arjan Dhillon',
          'Nimrat Khaira',
          'Amrinder Gill',
        ],
      },
      {
        label: 'Brands & Media',
        items: [
          'Spotify',
          'Stake',
          'Billboard',
          'Rolling Loud',
          'Live Nation',
        ],
      },
    ],
  },
};

export const films: readonly Film[] = [
  {
    slug: 'said-and-done',
    video: 'mD_IvsomgLc',
    artist: 'Arjan Dhillon & Qarn Mallhi',
    song: 'Said & Done',
    director: 'Mani Mallhi',
    date: '2026-10-05T21:30:06-07:00',
    duration: 'PT3M13S',
    onYouTube: true,
    position: '50% 42%',
    mobile: '52% 45%',
    production: '50% 55%',
    poster: 'said-and-done',
    posterPosition: '50% 42%',
  },
  {
    slug: 'top-fella',
    video: 'V1aGtu68hC4',
    artist: 'Karan Aujla',
    song: 'Top Fella',
    director: 'Mani Mallhi',
    date: '2026-04-30T04:29:46-07:00',
    duration: 'PT3M18S',
    position: '50% 45%',
    mobile: '65% 45%',
    production: '50% 41%',
    productionMobile: '76% 41%',
    poster: 'top-fella',
    posterPosition: '50% 45%',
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
    slug: 'coachella-documentary',
    video: '-JCf5fIVRNA',
    artist: 'Diljit Dosanjh',
    song: 'Coachella Story',
    director: 'Qarn Mallhi',
    date: '2024-02-10T20:29:54-08:00',
    duration: 'PT24M45S',
    position: '50% 48%',
    mobile: '46% 48%',
    production: '52% 35%',
    poster: 'coachella-documentary',
    posterPosition: '50% 48%',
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
    slug: 'spotify-gal-baat',
    video: 'A5pXmKhK-3Y',
    artist: 'Amrinder Gill',
    song: 'Spotify Gal Baat',
    displayTitle: 'Spotify Gal Baat ft. Amrinder Gill',
    director: 'Mani Mallhi',
    date: '2026-11-18T01:30:18-08:00',
    duration: 'PT6M48S',
    position: '50% 35%',
    mobile: '50% 35%',
    production: '45% 35%',
    poster: 'spotify-gal-baat',
    posterPosition: '50% 35%',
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
    position: '50% 48%',
    mobile: '50% 48%',
    production: '50% 32%',
    poster: 'one-call-away',
    posterPosition: '50% 48%',
  },
  {
    slug: 'idk-how',
    video: 'fqTR0UUL-OQ',
    artist: 'Karan Aujla',
    song: 'IDK How',
    director: 'Qarn Mallhi',
    date: '2024-06-26T21:30:07-07:00',
    duration: 'PT2M55S',
    position: '50% 42%',
    mobile: '52% 40%',
    production: '50% 35%',
    poster: 'idk-how',
    posterPosition: '50% 42%',
  },
  {
    slug: 'fallin-apart',
    video: 'VbOgch_i3qg',
    artist: 'Karan Aujla',
    song: 'Fallin Apart',
    director: 'Qarn Mallhi',
    date: '2023-03-03T04:30:10-08:00',
    duration: 'PT3M24S',
    position: '50% 0%',
    mobile: '50% 0%',
    production: '50% 35%',
    productionMobile: '52% 35%',
    poster: 'fallin-apart',
    posterPosition: '50% 0%',
    noZoom: true,
  },
  {
    slug: 'wavy',
    video: 'XTp5jaRU3Ws',
    artist: 'Karan Aujla',
    song: 'Wavy',
    director: 'Qarn Mallhi',
    date: '2024-11-15T04:30:16-08:00',
    duration: 'PT2M41S',
    position: '50% 52%',
    mobile: '50% 52%',
    production: '50% 45%',
    poster: 'wavy',
    posterPosition: '50% 52%',
  },
  {
    slug: 'sifar-safar',
    video: 'TU1HQnU_9ME',
    artist: 'Karan Aujla',
    song: 'Sifar Safar',
    director: 'Qarn Mallhi',
    date: '2024-10-18T04:30:10-07:00',
    duration: 'PT3M4S',
    position: '50% 45%',
    mobile: '46% 45%',
    production: '47% 37%',
    poster: 'sifar-safar',
    posterPosition: '50% 45%',
  },
  {
    slug: 'blooming',
    video: 'TX2FamjhiL0',
    artist: 'Nimrat Khaira',
    song: 'Blooming',
    director: 'Mani Mallhi',
    date: '2026-11-15T20:30:11-08:00',
    duration: 'PT3M16S',
    position: '42% 52%',
    mobile: '28% 52%',
    production: '50% 35%',
    poster: 'blooming',
    posterPosition: '42% 52%',
  },
  {
    slug: 'on-top',
    video: 'aFWDOFg7X2A',
    artist: 'Karan Aujla',
    song: 'On Top',
    director: 'Qarn Mallhi',
    date: '2022-11-24T21:25:06-08:00',
    duration: 'PT3M7S',
    position: '48% 48%',
    mobile: '46% 48%',
    production: '50% 32%',
    poster: 'on-top',
    posterPosition: '48% 48%',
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
  {
    slug: 'take-it-easy',
    video: 'Guq9Vl8dK30',
    artist: 'Karan Aujla',
    song: 'Take It Easy',
    director: 'Qarn Mallhi',
    date: '2023-02-16T04:30:21-08:00',
    duration: 'PT2M54S',
    position: '50% 42%',
    mobile: '49% 42%',
    production: '50% 35%',
    poster: 'take-it-easy',
    posterPosition: '50% 42%',
  },
  {
    slug: 'wytb',
    video: 'RuDsBrSczis',
    artist: 'Karan Aujla',
    song: 'WYTB',
    director: 'Qarn Mallhi',
    date: '2022-11-24T21:30:10-08:00',
    duration: 'PT3M26S',
    position: '50% 48%',
    mobile: '52% 48%',
    production: '50% 30%',
    poster: 'wytb',
    posterPosition: '50% 48%',
  },
  {
    slug: 'yeah-naah',
    video: 'i_JPpUiOc2Y',
    artist: 'Karan Aujla',
    song: 'Yeah Naah',
    director: 'Qarn Mallhi',
    date: '2023-03-15T05:30:07-07:00',
    duration: 'PT3M9S',
    position: '50% 42%',
    mobile: '50% 42%',
    production: '50% 42%',
    poster: 'yeah-naah',
    posterPosition: '50% 42%',
  },
  {
    slug: 'rawalpindi',
    video: 'z9hDB2BYMYA',
    artist: 'Josh Brar',
    song: 'Rawalpindi',
    director: 'Mani Mallhi',
    date: '2026-04-01T21:30:07-07:00',
    duration: 'PT3M58S',
    position: '50% 50%',
    mobile: '50% 50%',
    production: '50% 38%',
    poster: 'rawalpindi',
    posterPosition: '50% 50%',
  },
  {
    slug: 'enigma',
    video: 'w1HifS-RdY4',
    artist: 'Arjan Dhillon',
    song: 'Enigma',
    director: 'Mani Mallhi',
    date: '2026-05-22T20:30:07-07:00',
    duration: 'PT3M3S',
    position: '50% 54%',
    mobile: '50% 54%',
    production: '50% 38%',
    poster: 'enigma',
    posterPosition: '50% 54%',
  },
  {
    slug: 'that-girl',
    video: 'oGORM1_ziSY',
    artist: 'Amrinder Gill',
    song: 'That Girl',
    director: 'Qarn Mallhi',
    date: '2024-05-23T20:59:14-07:00',
    duration: 'PT2M24S',
    position: '50% 48%',
    mobile: '50% 48%',
    production: '55% 35%',
    poster: 'that-girl',
    posterPosition: '50% 48%',
  },
  {
    slug: 'top-g',
    video: '50pMSA5nKws',
    artist: 'Sultaan',
    song: 'Top G',
    director: 'Qarn Mallhi',
    date: '2025-01-29T20:31:53-08:00',
    duration: 'PT3M5S',
    position: '50% 58%',
    mobile: '50% 58%',
    production: '50% 35%',
    poster: 'top-g',
    posterPosition: '50% 58%',
  },
  {
    slug: 'bachke-bachke',
    video: 'fRJ03btNsao',
    artist: 'Karan Aujla',
    song: 'Bachke Bachke',
    director: 'Qarn Mallhi',
    date: '2023-11-15T20:30:12-08:00',
    duration: 'PT3M54S',
    position: '48% 46%',
    mobile: '48% 46%',
    production: '45% 35%',
    poster: 'bachke-bachke',
    posterPosition: '48% 46%',
  },
  {
    slug: 'who-they',
    video: 'wBw6Leb5F2U',
    artist: 'Karan Aujla',
    song: 'Who They',
    director: 'Qarn Mallhi',
    date: '2024-07-18T04:30:31-07:00',
    duration: 'PT3M40S',
    position: '48% 52%',
    mobile: '46% 52%',
    production: '50% 38%',
    poster: 'who-they',
    posterPosition: '48% 52%',
  },
];

export const NAV_ITEMS = [
  { label: 'HOME', to: '/' },
  { label: 'ABOUT', to: '/about' },
] as const;

export const filmDisplayTitle = (film: Film): string =>
  film.displayTitle ??
  `${film.artist} "${film.song}"${film.suffix ? ` ${film.suffix}` : ''}`;

export const youtubeWatchUrl = (videoId: string): string =>
  `https://www.youtube.com/watch?v=${videoId}`;

export const instagramUrl = (handle: string): string =>
  `https://www.instagram.com/${handle}/`;

export const contactMailtoUrl = (): string =>
  `mailto:${studio.email}?subject=${encodeURIComponent(`${studio.name} Inquiry`)}`;

export const stillSrc = (name: StillName): string =>
  `/assets/stills/${name}.webp?v=${STILL_VERSIONS[name]}`;

export const filmCredits = (film: Film): string =>
  `${filmDisplayTitle(film)}. Directed by ${film.director}. Video production by ${studio.name}.`;

export const findFilmBySlug = (slug: string | undefined): Film | undefined =>
  films.find((film) => film.slug === slug);
