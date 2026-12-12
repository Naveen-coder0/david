import { FilmTile } from '../components/FilmTile';
import { films, productionFilms, studio } from '../data/films';

export interface GalleryPageProps {
  readonly mode: 'director' | 'producer';
}

export function GalleryPage({ mode }: GalleryPageProps) {
  const producer = mode === 'producer';
  const collection = producer ? productionFilms : films;

  return (
    <>
      <h1 className="sr-only">
        {studio.name} — {producer ? 'Producer' : 'Director'}
      </h1>
      {!producer && (
        <section className="gallery-hero" data-reveal="" aria-label={studio.name}>
          {studio.about.highlights.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </section>
      )}
      {collection.map((film, index) => (
        <FilmTile
          key={`${mode}-${film.slug}`}
          film={film}
          index={index}
          producer={producer}
        />
      ))}
    </>
  );
}
