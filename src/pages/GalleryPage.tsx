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
