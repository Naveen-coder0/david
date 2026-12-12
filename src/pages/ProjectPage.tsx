import { type CSSProperties } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import {
  STILL_DIMENSIONS,
  filmDisplayTitle,
  findFilmBySlug,
  stillSrc,
  youtubeWatchUrl,
} from '../data/films';
import { warmYouTubeOrigin } from '../lib/warmYouTube';

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const film = findFilmBySlug(slug);

  if (!film) {
    return <Navigate to="/" replace />;
  }

  const { width, height } = STILL_DIMENSIONS[film.poster];
  const posterStyle = {
    '--focus': film.posterPosition ?? '50% 50%',
  } as CSSProperties;

  return (
    <>
      <h1 className="film-title">{filmDisplayTitle(film)}</h1>
      <figure className="player">
        <div className="screen">
          <a
            className="player-poster"
            href={youtubeWatchUrl(film.video)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch ${film.song} by ${film.artist} on YouTube (opens in a new tab)`}
            data-video={film.video}
            data-external=""
            onPointerEnter={warmYouTubeOrigin}
            onFocus={warmYouTubeOrigin}
          >
            <img
              fetchPriority="high"
              decoding="sync"
              src={stillSrc(film.poster)}
              alt=""
              width={width}
              height={height}
              style={posterStyle}
            />
            <svg viewBox="0 0 32 32" aria-hidden="true" className="play-icon">
              <path d="M0 1.55C0 .5.9.08 1.8.52l28.9 14.3c1 .5 1 1.86 0 2.36L1.8 31.48C.9 31.92 0 31.5 0 30.45Z" />
            </svg>
            <span className="watch-label">
              Watch on YouTube{' '}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M2 14 14 2M3 2h11v11"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
            </span>
          </a>
        </div>
      </figure>
    </>
  );
}
