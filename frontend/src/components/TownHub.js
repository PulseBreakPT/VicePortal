import { NeonCipher } from './NeonCipher';
import { ChevronRight, Compass, House, Search, Trophy, Users, Gamepad2, Info, Film } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { image } from '../data/catalog';
import { entries as catalog } from '../data/portal';
import { Reveal } from './AtlasUI';
import { HomeCarousel } from './HomeCarousel';
import { hubDestinations, primaryHubPaths } from './homeContent.mjs';

// Keep homepage destination covers bundled and deterministic. These are
// editorial category covers, not evidence for a specific gameplay feature.
const hubCovers={
  missions:'story-preview',
  saved:'leonida_keys_01',
  cheats:'vice_city_06',
  activities:'mount_kalaga_national_park_01',
  properties:'port_gellhorn_01',
  collectibles:'grassrivers_03',
  trophies:'vice_city_24',
  online:'vice_city_11',
  mechanics:'garage-preview',
};
const HubPhoto=({id})=><img className="hub-cover-photo" src={image(hubCovers[id])} alt="" loading="eager" decoding="async"/>;
const hubIcons={Compass,House,Search,Trophy,Users,Gamepad2};
export const ProgressPreview = ({saved}) => {
  const count=catalog.filter(item=>saved.includes(item.id)).length;
  const percent=catalog.length?Math.round(count/catalog.length*100):0;
  const groups=[['Regions','Region'],['Characters','Character'],['Screenshots','Image']];
  return <div className="hub-progress-preview"><div className="hub-progress-top"><div className="hub-ring" style={{'--progress':`${percent}%`}}><strong data-testid="home-saved-percentage"><NeonCipher value={`${percent}%`} variant="number"/></strong><small>saved</small></div><div className="hub-progress-key"><strong>By collection</strong>{groups.map(([label,kind])=><div key={kind}><span>{label}</span><span data-testid={`home-saved-${kind.toLowerCase()}`}>{catalog.filter(item=>item.kind===kind&&saved.includes(item.id)).length}</span></div>)}</div></div></div>;
};
export const TownHub = ({saved}) => {
  const navigate=useNavigate();
  return <section className="town-hub" id="jump-in" data-testid="jump-in-section">
  <Reveal data-card="banner" className="town-banner"><div className="hub-banner-art"><img src={image('rs-poster-2')} alt="" loading="lazy" decoding="async"/></div><div className="hub-banner-copy"><span className="hub-editorial-label">THE GAME / REFERENCE</span><h2 data-testid="banner-heading">GAME <span>INFORMATION</span></h2><p data-testid="banner-description">Platforms, editions and development references.</p></div><button onClick={()=>navigate(primaryHubPaths[0])} data-testid="banner-explore-game"><Info size={18}/> Open game files <ChevronRight className="hub-banner-arrow" size={18}/></button></Reveal>
  <h2 className="town-section-title" data-testid="jump-in-heading">Paradise comes at a price.</h2>
  <HomeCarousel className="town-hub-grid" id="destinations" label="destinations">
    <Reveal data-card="feature" data-card-action className="hub-tile hub-map-tile hub-missions-tile"><HubPhoto id="missions"/><button className="card-click-target" onClick={()=>navigate(primaryHubPaths[1])} data-testid="hub-missions-open" aria-label="Browse missions"/><span className="hub-map-chip"><Film size={15}/> On the job</span><div className="hub-tile-caption"><h3>Missions</h3><p>Story missions, side jobs and encounters</p></div></Reveal>
    <Reveal data-card="feature" data-card-action className="hub-tile hub-progress" delay={.06}><HubPhoto id="saved"/><ProgressPreview saved={saved}/><button className="card-click-target" onClick={()=>navigate(primaryHubPaths[2])} data-testid="hub-saved-open" aria-label="Open your saved atlas"/><div className="hub-tile-caption"><span className="hub-editorial-label">YOUR COLLECTION</span><h3>Saved atlas</h3><p data-testid="home-saved-summary">Your personal collection</p></div></Reveal>
    <Reveal data-card="feature" data-card-action className="hub-tile hub-field-notes" delay={.12}><HubPhoto id="cheats"/><div className="hub-field-preview" data-testid="home-cheats-platforms"><span>PLATFORM INDEX</span>{[['01','PlayStation'],['02','Xbox'],['03','PC']].map(([number,title])=><div key={number}><small>{number}</small><p>{title}</p></div>)}</div><button className="card-click-target" onClick={()=>navigate(primaryHubPaths[3])} data-testid="hub-cheats-open" aria-label="Browse cheat code references"/><div className="hub-tile-caption"><span className="hub-editorial-label">REFERENCE FILES</span><h3>Cheats</h3><p>Source-checked code references</p></div></Reveal>
    {hubDestinations.map(([id,title,sub,,path,icon],index)=>{const Icon=hubIcons[icon];return <Reveal data-card="feature" data-card-action className={`hub-tile hub-small hub-${id}`} key={id} delay={index*.035}><HubPhoto id={id}/><button className="card-click-target" onClick={()=>navigate(path)} data-testid={`hub-${id}-open`} aria-label={`Open ${title}`}/><span className="hub-floating-icon" aria-hidden="true"><Icon size={21} strokeWidth={1.7}/></span><div className="hub-tile-caption"><h3>{title}</h3><p>{sub}</p></div><ChevronRight className="hub-tile-arrow" size={18} aria-hidden="true"/></Reveal>;})}
  </HomeCarousel>
</section>;
};
