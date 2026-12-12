import { type CSSProperties } from 'react';
import {
  type Film,
  STILL_DIMENSIONS,
  type StillName,
  filmDisplayTitle,
  stillSrc,
  youtubeWatchUrl,
} from '../data/films';
import { warmYouTubeOrigin } from '../lib/warmYouTube';

export interface FilmTileProps {
  readonly film: Film;
  readonly index: number;
  readonly producer?: boolean;
}

export function FilmTile({ film, index, producer = false }: FilmTileProps) {
  const stillName: StillName = producer
    ? (`${film.slug}-production` as StillName)
    : (film.slug as StillName);
  const { width, height } = STILL_DIMENSIONS[stillName];
  const focus = producer ? film.production : film.position;
  const mobileFocus = producer
    ? (film.productionMobile ?? focus)
    : (film.mobile ?? focus);
  const title = producer
    ? `"${film.song}" // ${film.director}`
    : filmDisplayTitle(film);

  const tileStyle = {
    '--focus': focus,
    '--mobile-focus': mobileFocus,
  } as CSSProperties;

  return (
    <a
      className="film-tile"
      data-reveal=""
      href={youtubeWatchUrl(film.video)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch ${title} on YouTube`}
      style={tileStyle}
      onPointerEnter={warmYouTubeOrigin}
      onFocus={warmYouTubeOrigin}
      onTouchStart={warmYouTubeOrigin}
    >
      <img
        src={stillSrc(stillName)}
        alt=""
        width={width}
        height={height}
        fetchPriority={index === 0 ? 'high' : index > 5 ? 'low' : 'auto'}
        loading={index >= 6 ? 'lazy' : undefined}
        decoding={index >= 6 ? 'async' : 'sync'}
      />
      <h2>
        <span>{title}</span>
      </h2>
    </a>
  );
}
