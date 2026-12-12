import {
  STILL_DIMENSIONS,
  contactMailtoUrl,
  films,
  instagramUrl,
  stillSrc,
  studio,
  youtubePlaylistUrl,
  youtubeWatchUrl,
} from '../data/films';
import { warmYouTubeOrigin } from '../lib/warmYouTube';

export function ContactPage() {
  const contactFilm =
    films.find((item) => item.slug === studio.contactFilm) ?? films[0]!;
  const { width, height } = STILL_DIMENSIONS[studio.contactStill];
  const bioSentences = studio.bio.split(/(?<=\.) /);

  return (
    <>
      <div className="studio-bio" data-reveal="">
        <h1>{studio.name}</h1>
        <p>{studio.role}</p>
        {bioSentences.map((part) => (
          <p key={part}>{part}</p>
        ))}
        {studio.directors.map((person) => (
          <p key={person.account}>
            <em>Director</em>{' '}
            <a
              href={instagramUrl(person.account)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {person.name}
            </a>
          </p>
        ))}
        <p>
          <em>Inquiries</em>{' '}
          <a href={contactMailtoUrl()}>{studio.email}</a>
        </p>
        <div className="studio-socials">
          <a
            aria-label="Instagram"
            href={instagramUrl(studio.instagram)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <rect x="1.7" y="1.7" width="20.6" height="20.6" rx="5.7" />
              <circle cx="12" cy="12" r="4.8" />
              <circle
                fill="currentColor"
                stroke="none"
                cx="18.3"
                cy="5.8"
                r="1.25"
              />
            </svg>
          </a>
          <a
            aria-label="Watch the films on YouTube"
            href={youtubePlaylistUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onPointerEnter={warmYouTubeOrigin}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path
                fill="currentColor"
                stroke="none"
                fillRule="evenodd"
                d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 8.4l6.3 3.6-6.3 3.6Z"
              />
            </svg>
          </a>
          <a aria-label={`Email ${studio.name}`} href={contactMailtoUrl()}>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <rect x="1.5" y="4.2" width="21" height="15.6" rx="2.2" />
              <path d="m2.3 5.4 9.7 7.7 9.7-7.7" />
            </svg>
          </a>
        </div>
      </div>
      <a
        className="studio-image"
        data-reveal=""
        href={youtubeWatchUrl(contactFilm.video)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Watch ${contactFilm.song} on YouTube`}
        onPointerEnter={warmYouTubeOrigin}
      >
        <img
          src={stillSrc(studio.contactStill)}
          alt={`Film still from ${contactFilm.song}`}
          width={width}
          height={height}
          fetchPriority="high"
          decoding="sync"
        />
      </a>
    </>
  );
}
