import { Link } from 'react-router-dom';
import { ArrowUpRight, Play } from 'lucide-react';
import { legacyDestination } from '../../data/canonicalNavigation.mjs';
import { sectionById } from '../../data/sections';
import './MediaContactSheet.css';

const frames = [
  ['screenshots', 'rs-screens.webp', 'frame-wide'],
  ['videos', 'rs-trailer2.webp', 'frame-screen'],
  ['artwork', 'rs-poster-0.webp', 'frame-small'],
  ['wallpapers', 'vice_city_09.webp', 'frame-small'],
  ['covers', 'rs-poster-2.webp', 'frame-small'],
];
const base = process.env.PUBLIC_URL || '';

export function MediaContactSheet() {
  return <section className="va-media-sheet" aria-labelledby="va-media-sheet-title" data-testid="media-contact-sheet">
    <header className="va-media-sheet-heading">
      <span aria-hidden="true">VICE ATLAS / MEDIA</span>
      <h2 id="va-media-sheet-title">Media collections</h2>
    </header>
    <ul className="va-media-frames">
      {frames.map(([id, image, variant], index) => <li key={id} className={variant}>
        <Link to={legacyDestination(id)} className="va-media-frame" data-testid={'media-cover-'+id}>
          <div className="va-media-frame-art">
            <img src={base+'/images/'+image} alt="" loading={index<2?'eager':'lazy'} decoding="async" />
            <span className="va-media-frame-number" aria-hidden="true">0{index+1}</span>
            {id==='videos'&&<span className="va-media-play-mark" aria-hidden="true"><Play size={22} fill="currentColor"/></span>}
          </div>
          <div className="va-media-frame-caption">
            <span>{sectionById[id].title}</span>
            <ArrowUpRight size={19} aria-hidden="true"/>
          </div>
        </Link>
      </li>)}
    </ul>
  </section>;
}
