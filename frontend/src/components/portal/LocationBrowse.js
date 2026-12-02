import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { regions } from '../../data/catalog';
import { entryById } from '../../data/portal';
import './LocationBrowse.css';

const leads = regions.slice(0, 4);

export function LocationTitle({section}) {
  return <header className="va-location-title" data-testid="location-text-title">
    <span aria-hidden="true">VICE ATLAS / LEONIDA</span>
    <h1 data-testid="page-title">{section.title}</h1>
    <p data-testid="page-description">{section.description}</p>
  </header>;
}
export function LocationBrowse() {
  return <section className="va-location-browse" data-testid="location-region-strip" aria-labelledby="va-location-strip-title">
    <header className="va-location-browse-title">
      <h2 id="va-location-strip-title">Explore Leonida</h2>
    </header>
    <ul className="va-location-photos">
      {leads.map(region => <li key={region.id}>
        <Link className="va-location-photo-card" to={entryById[region.id].path}>
          <div className="va-location-photo"><img src={region.image} alt="" decoding="async" /></div>
          <div className="va-location-caption">
            <span className="va-location-type">{region.category}</span>
            <span className="va-location-name">{region.title}<ArrowUpRight size={17} aria-hidden="true"/></span>
            <span className="va-location-description">{region.subtitle}</span>
          </div>
        </Link>
      </li>)}
    </ul>
  </section>;
}
