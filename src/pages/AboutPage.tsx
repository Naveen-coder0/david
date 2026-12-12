import { contactMailtoUrl, instagramUrl, studio } from '../data/films';

export function AboutPage() {
  return (
    <div className="about-copy" data-reveal="">
      <h1>About</h1>
      <p className="about-lead">{studio.about.agency}</p>
      <p className="about-founders">{studio.about.founders}</p>

      <div className="about-highlights">
        {studio.about.highlights.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <section className="about-collaborators" aria-label="Collaborators">
        <h2>Collaborators Include</h2>
        {studio.about.collaborators.map((group) => (
          <div className="about-group" key={group.label}>
            <h3>{group.label}</h3>
            <p>{group.items.join(' · ')}</p>
          </div>
        ))}
      </section>

      <div className="about-contact">
        <a
          href={instagramUrl(studio.instagram)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {studio.instagramDisplay}
        </a>
        <a href={contactMailtoUrl()}>{studio.email}</a>
      </div>
    </div>
  );
}
