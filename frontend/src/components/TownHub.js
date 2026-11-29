import { ChevronRight, Compass, House, Search, Users, Gamepad2, Info, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { image } from '../data/catalog';
import { Reveal } from './AtlasUI';
import { HomeCarousel } from './HomeCarousel';
import { hubDestinations } from './homeContent.mjs';

const hubIcons={Compass,House,Search,Users,Gamepad2,BookOpen};

export const TownHub = () => {
  const navigate=useNavigate();
  return <section className="town-hub" id="jump-in" data-testid="jump-in-section">
    <Reveal data-card="banner" className="town-banner"><div className="hub-banner-art"><img src={image('rs-poster-2')} alt="" loading="lazy" decoding="async"/></div><div className="hub-banner-copy"><span className="hub-editorial-label">THE GAME / REFERENCE</span><h2 data-testid="banner-heading">GAME <span>INFORMATION</span></h2><p data-testid="banner-description">Platforms, editions and development references.</p></div><button onClick={()=>navigate('/game')} data-testid="banner-explore-game"><Info size={18}/> Open game files <ChevronRight className="hub-banner-arrow" size={18}/></button></Reveal>
    <h2 className="town-section-title" data-testid="jump-in-heading">Keep exploring.</h2>
    <HomeCarousel className="town-hub-grid" id="destinations" label="destinations">
      {hubDestinations.map(([id,title,sub,photo,path,icon],index)=>{const Icon=hubIcons[icon];return <Reveal data-card="feature" data-card-action className={`hub-tile hub-small hub-${id}`} key={id} delay={index*.035}><img className="hub-cover-photo" src={image(photo)} alt="" loading="eager" decoding="async"/><button className="card-click-target" onClick={()=>navigate(path)} data-testid={`hub-${id}-open`} aria-label={`Open ${title}`}/><span className="hub-floating-icon" aria-hidden="true"><Icon size={21} strokeWidth={1.7}/></span><div className="hub-tile-caption"><h3>{title}</h3><p>{sub}</p></div><ChevronRight className="hub-tile-arrow" size={18} aria-hidden="true"/></Reveal>;})}
    </HomeCarousel>
  </section>;
};
