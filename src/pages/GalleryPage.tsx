import { FilmTile } from '../components/FilmTile';
import { films, studio } from '../data/films';

export function GalleryPage() {
  return (
    <>
      <h1 className="sr-only">{studio.name}</h1>
      <section className="gallery-hero" data-reveal="" aria-label={studio.name}>
        {studio.about.highlights.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </section>
      {films.map((film, index) => (
        <FilmTile key={film.slug} film={film} index={index} />
      ))}
    </>
  );
}
