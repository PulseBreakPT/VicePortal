import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, BookOpen, CarFront, Clapperboard, ListChecks, Map, Newspaper, Play, Search, Shirt } from 'lucide-react';
import { NeonCipher } from './NeonCipher';
import { image } from '../data/catalog';
import { getItemPath } from '../data/portal';
import { pauseDestinations } from './pauseNav.mjs';

const icons={BookOpen,CarFront,Clapperboard,ListChecks,Map,Newspaper,Shirt};
const title=['LEONIDA','FIELD GUIDE'];
// Route, not a public /videos asset; construct it after the Pages asset rewrite.
const trailerRoute=getItemPath({id:'trailer-2'});

export function Hero({open}) {
  const reduced=useReducedMotion();
  const scene=useRef(null);
  const {scrollYProgress}=useScroll({target:scene,offset:['start start','end start']});
  const sceneY=useTransform(scrollYProgress,[0,1],[0,28]);
  return <section ref={scene} id="home" className="vp-pause vf-opening" aria-labelledby="vice-opening-title" data-testid="hero-section">
    <div className="vf-frame">
      <div className="vf-poster">
        <picture className="vf-poster-image">
          <source media="(max-width:760px)" srcSet={image('rs-launch-mobile')}/>
          <img width="2560" height="1313" src={image('rs-launch')} fetchPriority="high" decoding="async" alt=""/>
        </picture>
        <div className="vf-poster-copy">
          <span className="vf-overline"><i/> THE INDEPENDENT GTA VI ATLAS</span>
          <h1 id="vice-opening-title" data-testid="hero-heading">{title.map(line=><span key={line}><NeonCipher value={line} block/></span>)}</h1>
          <p>Find your way through Leonida. Explore the map, the people and what to play next.</p>
          <div className="vf-actions">
            <Link to="/map" className="vf-primary" data-testid="pause-map-cta"><Map size={17} aria-hidden="true"/> Open the map <ArrowRight size={17} aria-hidden="true"/></Link>
            <button type="button" className="vf-secondary" data-testid="home-search" onClick={()=>open({type:'search'})} aria-label="Search GTA VI"><Search size={16} aria-hidden="true"/> Search the atlas</button>
          </div>
        </div>
        <span className="vf-poster-credit">Artwork © Rockstar Games</span>
      </div>
      <aside className="vf-side" aria-label="Leonida preview">
        <motion.figure className="vf-map-preview" style={reduced?{}:{y:sceneY}} data-testid="pause-map-illustration">
          <img src={process.env.PUBLIC_URL+'/images/vice-atlas-night.svg'} width="620" height="800" loading="eager" decoding="async" alt="Illustrated overview of Leonida"/>
          <figcaption><span>LEONIDA</span><strong>Atlas preview</strong></figcaption>
        </motion.figure>
        <Link to={trailerRoute} className="vf-trailer" data-testid="vf-trailer">
          <img src={image('rs-screens')} width="2560" height="1024" alt="" loading="eager" decoding="async"/>
          <span><small>ROCKSTAR GAMES</small><strong>Watch trailer</strong></span><i><Play size={16} fill="currentColor" aria-hidden="true"/></i>
        </Link>
      </aside>
    </div>
    <div className="vf-pause-bar">
      <div><span className="vf-overline"><i/> ATLAS INDEX</span><a className="vf-directory-link" href="#start-here">Browse all <ArrowDown size={14} aria-hidden="true"/></a></div>
      <nav className="vf-route-dock" aria-label="Quick access" data-testid="pause-routes">
        {pauseDestinations.map(({label,path,image:cover,icon,hint})=>{
          const Icon=icons[icon];
          return <Link key={path} to={path} className="vf-route" title={hint}><img src={image(cover)} width="82" height="70" loading="lazy" decoding="async" alt=""/><span><Icon size={15} aria-hidden="true"/><strong>{label}</strong></span></Link>;
        })}
      </nav>
    </div>
  </section>;
}
