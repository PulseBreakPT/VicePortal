import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, BookOpen, CarFront, Clapperboard, ListChecks, Map, Newspaper, Search, Shirt } from 'lucide-react';
import { NeonCipher } from './NeonCipher';
import { image } from '../data/catalog';
import { pauseDestinations } from './pauseNav.mjs';

const icons={BookOpen,CarFront,Clapperboard,ListChecks,Map,Newspaper,Shirt};
const title=['YOUR GTA VI','FIELD GUIDE'];

export function Hero({open}) {
  const reduced=useReducedMotion();
  const scene=useRef(null);
  const {scrollYProgress}=useScroll({target:scene,offset:['start start','end start']});
  const sceneY=useTransform(scrollYProgress,[0,1],[0,28]);
  return <section ref={scene} id="home" className="vp-pause" aria-labelledby="vice-opening-title" data-testid="hero-section">
    <div className="vp-pause-intro">
      <h1 id="vice-opening-title" data-testid="hero-heading">{title.map(line=><span key={line}><NeonCipher value={line} block/></span>)}</h1>
      <p>Vice Atlas is your independent guide to the map, missions, vehicles and people of Leonida.</p>
      <div className="vp-pause-actions">
        <Link to="/map" className="vp-pause-cta" data-testid="pause-map-cta"><Map size={17} aria-hidden="true"/>Open the map<ArrowRight size={17} aria-hidden="true"/></Link>
        <button type="button" className="vp-pause-search" data-testid="home-search" onClick={()=>open({type:'search'})} aria-label="Search GTA VI"><Search size={18} aria-hidden="true"/></button>
      </div>
      <a className="vp-pause-directory" href="#start-here">Browse the database <ArrowDown size={14} aria-hidden="true"/></a>
    </div>
    <nav className="vp-pause-routes" aria-label="Quick access" data-testid="pause-routes">
      {pauseDestinations.map(({label,path,image:cover,icon,hint})=>{
        const Icon=icons[icon];
        return <Link key={path} to={path} className="vp-pause-row">
          <Icon size={18} aria-hidden="true"/>
          <span><strong>{label}</strong><small>{hint}</small></span>
          <img src={image(cover)} width="82" height="70" loading="lazy" decoding="async" alt=""/>
        </Link>;
      })}
    </nav>
    <motion.figure className="vp-pause-art" style={reduced?{}:{y:sceneY}} data-testid="pause-map-illustration">
      <img src={process.env.PUBLIC_URL+'/images/vice-atlas-night.svg'} width="620" height="800" fetchPriority="high" decoding="async" alt="Illustrated coastline with violet road lines and pink city lights"/>
      <figcaption>LEONIDA <span aria-hidden="true">/</span> ILLUSTRATED OVERVIEW</figcaption>
    </motion.figure>
  </section>;
}
