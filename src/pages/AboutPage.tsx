import { Link } from 'react-router-dom';
import { studio } from '../data/films';

export function AboutPage() {
  return (
    <div className="about-copy" data-reveal="">
      <h1>About</h1>
      <p className="about-lead">{studio.about.agency}</p>
      <p className="about-founders">{studio.about.founders}</p>
      <div className="about-links">
        <Link to="/">View work</Link>
        <Link to="/bio">Inquiries</Link>
      </div>
    </div>
  );
}
