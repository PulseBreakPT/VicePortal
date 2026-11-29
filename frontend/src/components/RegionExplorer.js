import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { regions } from '../data/catalog';
import { locationThemeStyle } from '../data/locationThemes';
import './RegionExplorer.css';

export function RegionExplorer({onExplore}){
 const [selected,setSelected]=useState(regions[0]);
 return <section className="region-explorer" data-testid="region-map" data-entry-theme={selected.id} style={locationThemeStyle(selected)} aria-label="Leonida regions">
  <div className="region-explorer-grid" aria-label="Select a region">
   {regions.map(region=><button type="button" className={'region-explorer-card'+(selected.id===region.id?' is-selected':'')} style={locationThemeStyle(region)} key={region.id} data-testid={'map-select-'+region.id} aria-pressed={selected.id===region.id} onClick={()=>setSelected(region)}>
    <img src={region.image} alt="" loading="lazy" decoding="async"/>
    <span className="region-explorer-shade" aria-hidden="true"/>
    <strong>{region.title}</strong>
    {selected.id===region.id&&<span className="region-explorer-check" aria-hidden="true"><Check size={16}/></span>}
   </button>)}
  </div>
  <div className="region-explorer-feature" data-entry-theme={selected.id} data-testid="map-viewport">
   <img key={selected.id} src={selected.image} alt={selected.title+' in GTA VI'} decoding="async"/>
   <div className="region-explorer-feature-copy">
    <h2 data-testid="map-selected-region">{selected.title}</h2>
    {onExplore?<button type="button" className="region-explorer-action" data-testid="map-region-explore" onClick={()=>onExplore(selected)}>Explore region <ArrowUpRight size={19}/></button>:<Link className="region-explorer-action" to={'/regions/'+selected.id} data-testid="map-region-explore">Explore region <ArrowUpRight size={19}/></Link>}
   </div>
  </div>
  <p className="region-explorer-credit" data-testid="map-overview-note">Region imagery: Rockstar Games. This is a region browser, not a gameplay map.</p>
 </section>;
}
