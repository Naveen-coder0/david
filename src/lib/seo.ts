import {
  type Film,
  filmCredits,
  filmDisplayTitle,
  films,
  findFilmBySlug,
  productionFilms,
  studio,
  youtubeWatchUrl,
} from '../data/films';

export interface PageMeta {
  readonly title: string;
  readonly description: string;
  readonly ogType: 'website' | 'video.other';
  readonly ogImage: string;
  readonly film?: Film;
}

const escapeHtml = (value: string): string =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

export function normalizeRoutePath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function getPageMeta(pathname: string): PageMeta {
  const normalized = normalizeRoutePath(pathname);
  if (normalized === '/producer') {
    const lead = productionFilms[0] ?? films[0]!;
    return {
      title: `Producer — ${studio.name}`,
      description: `Music videos produced by ${studio.name}.`,
      ogType: 'website',
      ogImage: `https://i.ytimg.com/vi/${lead.video}/maxresdefault.jpg`,
    };
  }
  if (normalized === '/about') {
    const lead = films[0]!;
    return {
      title: `About — ${studio.name}`,
      description: `${studio.about.agency} ${studio.about.founders}`,
      ogType: 'website',
      ogImage: `https://i.ytimg.com/vi/${lead.video}/maxresdefault.jpg`,
    };
  }
  if (normalized === '/bio') {
    const lead = films[0]!;
    return {
      title: `Contact — ${studio.name}`,
      description: `Contact ${studio.name}. ${studio.bio}`,
      ogType: 'website',
      ogImage: `https://i.ytimg.com/vi/${lead.video}/maxresdefault.jpg`,
    };
  }
  const slug = normalized.slice(1);
  const film = slug ? findFilmBySlug(slug) : undefined;
  if (film) {
    return {
      title: `${filmDisplayTitle(film)} — ${studio.name}`,
      description: filmCredits(film),
      ogType: 'video.other',
      ogImage: `https://i.ytimg.com/vi/${film.video}/maxresdefault.jpg`,
      film,
    };
  }
  const lead = films[0]!;
  return {
    title: studio.name,
    description: `${studio.name}. ${studio.role}. ${studio.bio}`,
    ogType: 'website',
    ogImage: `https://i.ytimg.com/vi/${lead.video}/maxresdefault.jpg`,
  };
}

export function buildVideoJsonLd(film: Film): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: filmDisplayTitle(film),
    description: filmCredits(film),
    thumbnailUrl: `https://i.ytimg.com/vi/${film.video}/maxresdefault.jpg`,
    uploadDate: film.date,
    duration: film.duration,
    url: youtubeWatchUrl(film.video),
    embedUrl: film.onYouTube ? undefined : `https://www.youtube-nocookie.com/embed/${film.video}`,
    director: { '@type': 'Person', name: film.director },
    productionCompany: { '@type': 'Organization', name: studio.name },
  }).replaceAll('<', '\\u003c');
}

export function getPrerenderRoutes(): string[] {
  return ['/', '/producer', '/about', '/bio', ...films.map((film) => `/${film.slug}`)];
}

export function renderHeadTags(pathname: string): string {
  const meta = getPageMeta(pathname);
  const jsonLd = meta.film
    ? `\n  <script type="application/ld+json">${buildVideoJsonLd(meta.film)}</script>`
    : '';
  return `<title>${escapeHtml(meta.title)}</title>
  <meta name="description" content="${escapeHtml(meta.description)}">
  <meta property="og:type" content="${meta.ogType}">
  <meta property="og:title" content="${escapeHtml(meta.title)}">
  <meta property="og:site_name" content="${escapeHtml(studio.name)}">
  <meta property="og:description" content="${escapeHtml(meta.description)}">
  <meta property="og:image" content="${escapeHtml(meta.ogImage)}">
  <meta name="twitter:card" content="summary_large_image">${jsonLd}`;
}
