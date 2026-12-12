import { studio } from '../data/films';

export function PageLoader() {
  return (
    <div className="page-loader" aria-hidden="true">
      <div className="page-loader-inner">
        <span className="page-loader-wordmark">{studio.name}</span>
        <span className="page-loader-bar" />
      </div>
    </div>
  );
}
