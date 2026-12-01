import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ChevronDown } from 'lucide-react';
import { RegionExplorer } from '../RegionExplorer';
import './FullscreenMap.css';

// MapGenie provides an official embed code for its Leonida map, also used by IGN.
export const MAPGENIE_EMBED = 'https://mapgenie.io/grand-theft-auto-6/maps/leonida?embed=light';
export const MAPGENIE_MAP = 'https://mapgenie.io/grand-theft-auto-6/maps/leonida';
export const IGN_MAP = 'https://www.ign.com/maps/gta-6/leonida';
export const EMBED_MAP = 'https://exploregta6.com/embed';
export const EMBED_CREDIT = 'https://exploregta6.com/map';

export function MapPage() {
  const [provider, setProvider] = useState('mapgenie');
  return <section className="va-map-shell" data-testid="fullscreen-map" data-map-provider={provider} aria-label="Leonida interactive map">
    <header className="va-map-toolbar">
      <Link to="/" className="va-map-back" data-testid="map-back"><ArrowLeft size={18} aria-hidden="true"/><span>Back to site</span></Link>
      <h1 className="va-map-title">Leonida <span>Map</span></h1>
      <div className="va-map-actions">
        <a className="va-map-ign" href={IGN_MAP} target="_blank" rel="noopener noreferrer" data-testid="map-open-ign" aria-label="Open IGN map in a new tab">IGN <ArrowUpRight size={15} aria-hidden="true"/></a>
        <details className="va-map-options" onKeyDown={e=>{if(e.key==='Escape'&&e.currentTarget.open){e.currentTarget.open=false;e.currentTarget.querySelector('summary').focus();}}}>
          <summary aria-label="Map options" title="Map options"><ChevronDown size={18} aria-hidden="true"/></summary>
          <div className="va-map-menu">
            <button type="button" aria-pressed={provider==='mapgenie'} data-testid="map-provider-mapgenie" onClick={e=>{setProvider('mapgenie');e.currentTarget.closest('details').open=false;}}>IGN / MapGenie</button>
            <button type="button" aria-pressed={provider==='interactive'} data-testid="map-provider-interactive" onClick={e=>{setProvider('interactive');e.currentTarget.closest('details').open=false;}}>ExploreGTA6 (alternative)</button>
            <button type="button" aria-pressed={provider==='ign'} data-testid="map-provider-ign" onClick={e=>{setProvider('ign');e.currentTarget.closest('details').open=false;}}>IGN website (experimental)</button>
            <button type="button" aria-pressed={provider==='regions'} data-testid="map-provider-regions" onClick={e=>{setProvider('regions');e.currentTarget.closest('details').open=false;}}>Region explorer</button>
          </div>
        </details>
      </div>
    </header>
    <div className="va-map-stage">
      {provider==='regions'?<div className="va-map-regions"><RegionExplorer/></div>:<>
        <iframe key={provider} data-testid="map-iframe" src={provider==='ign'?IGN_MAP:provider==='mapgenie'?MAPGENIE_EMBED:EMBED_MAP} title={provider==='ign'?'IGN GTA VI interactive map':provider==='mapgenie'?'MapGenie GTA VI interactive map':'ExploreGTA6 interactive map'} referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>
        {provider==='ign'?<div className="va-map-credit va-map-embed-note">If IGN cannot load here, <a href={IGN_MAP} target="_blank" rel="noopener noreferrer">open IGN</a> or <button type="button" onClick={()=>setProvider('mapgenie')}>switch map</button>.</div>:provider==='mapgenie'?<a className="va-map-credit" href={MAPGENIE_MAP} target="_blank" rel="noopener noreferrer">Map: IGN / MapGenie <ArrowUpRight size={12} aria-hidden="true"/></a>:<a className="va-map-credit" href={EMBED_CREDIT} target="_blank" rel="noopener noreferrer">Map: ExploreGTA6 <ArrowUpRight size={12} aria-hidden="true"/></a>}
      </>}
    </div>
  </section>;
}
