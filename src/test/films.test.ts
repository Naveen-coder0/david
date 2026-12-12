import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  STILL_DIMENSIONS,
  type StillName,
  filmDisplayTitle,
  films,
  productionFilms,
} from '../data/films';
import { buildVideoJsonLd, getPageMeta, getPrerenderRoutes } from '../lib/seo';

function readWebpSize(filePath: string): { width: number; height: number } {
  const buf = readFileSync(filePath);
  const chunk = buf.subarray(12, 16).toString();
  if (chunk === 'VP8X') {
    return {
      width: 1 + buf.readUIntLE(24, 3),
      height: 1 + buf.readUIntLE(27, 3),
    };
  }
  if (chunk === 'VP8 ') {
    return {
      width: buf.readUInt16LE(26) & 0x3fff,
      height: buf.readUInt16LE(28) & 0x3fff,
    };
  }
  const bits = buf.readUInt32LE(21);
  return {
    width: (bits & 0x3fff) + 1,
    height: ((bits >> 14) & 0x3fff) + 1,
  };
}

describe('portfolio data integrity', () => {
  it('has 23 unique films matching expected homepage order and titles', () => {
    expect(films).toHaveLength(23);
    const slugs = new Set(films.map((f) => f.slug));
    expect(slugs.size).toBe(films.length);

    const titles = films.map(filmDisplayTitle);
    expect(titles.slice(0, 7)).toEqual([
      'Arjan Dhillon "Said & Done" Qarn Mallhi',
      'Karan Aujla "Top Fella"',
      'Karan Aujla "Softly"',
      'Diljit Dosanjh "Coachella Story"',
      'Karan Aujla "Winning Speech"',
      'Spotify Gal Baat ft. Amrinder Gill',
      'Arjan Dhillon "One Call Away" feat. Jazzy B',
    ]);
    expect(titles).toContain('Karan Aujla "Fallin Apart"');
    expect(titles.at(-1)).toBe('Karan Aujla "Who They"');
  });

  it('sorts producer gallery newest-first', () => {
    const timestamps = productionFilms.map((f) => Date.parse(f.date));
    for (let i = 1; i < timestamps.length; i++) {
      expect(timestamps[i - 1]!).toBeGreaterThanOrEqual(timestamps[i]!);
    }
    expect(productionFilms[0]?.slug).toBe('spotify-gal-baat');
    expect(productionFilms.at(-1)?.slug).toBe('on-top');
  });

  it('verifies all stills exist on disk with matching dimensions', () => {
    const stillsDir = path.resolve(process.cwd(), 'public/assets/stills');
    for (const [name, expected] of Object.entries(STILL_DIMENSIONS)) {
      const file = path.join(stillsDir, `${name}.webp`);
      expect(existsSync(file), `missing still ${file}`).toBe(true);
      expect(readWebpSize(file)).toEqual(expected);
    }

    for (const film of films) {
      expect(STILL_DIMENSIONS[film.slug as StillName]).toBeDefined();
      expect(STILL_DIMENSIONS[`${film.slug}-production` as StillName]).toBeDefined();
      expect(STILL_DIMENSIONS[film.poster]).toBeDefined();
    }
  });

  it('generates SEO metadata, JSON-LD, and prerender routes', () => {
    expect(getPrerenderRoutes()).toHaveLength(26);
    expect(getPrerenderRoutes()).toContain('/about');
    expect(getPageMeta('/about').title).toBe('About — Brownwest Originals');
    const meta = getPageMeta('/counting-gems');
    expect(meta.title).toBe('Arjan Dhillon "Counting Gems" — Brownwest Originals');
    expect(meta.ogType).toBe('video.other');
    const jsonLd = JSON.parse(buildVideoJsonLd(meta.film!)) as Record<string, unknown>;
    expect(jsonLd['@type']).toBe('VideoObject');
    expect(jsonLd.url).toBe('https://www.youtube.com/watch?v=XbsShkWWMV0');
  });
});
