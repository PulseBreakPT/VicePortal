import { NeonCipher } from './NeonCipher';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Search } from 'lucide-react';
import { image } from '../data/catalog';

export const Hero=({open})=>{
  const reduced=useReducedMotion();
  const sceneRef=useRef(null);
  const {scrollYProgress:sceneProgress}=useScroll({target:sceneRef,offset:['start start','end start']});
  const sceneY=useTransform(sceneProgress,[0,1],[0,70]);
  return <div id="home" className="va-home-opening" data-testid="hero-section">
    <section ref={sceneRef} className="va-opening-scene" aria-labelledby="vice-opening-title">
      <motion.picture className="va-opening-art" style={reduced?{}:{y:sceneY}}><source media="(max-width:650px)" srcSet={image('rs-launch-mobile')}/><img src={image('rs-launch')} alt="" fetchPriority="high" decoding="async"/></motion.picture>
      <div className="va-opening-shade"/>
      <div className="va-opening-copy"><span className="pause-overline">YOUR INDEPENDENT GTA VI FIELD GUIDE</span><h1 id="vice-opening-title" className="pause-title" data-testid="hero-heading">{['LEONIDA', 'UNFILTERED'].map((line, i) => <span className="pause-mask" key={line}><motion.span initial={reduced ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: .85, delay: .12 + i * .1, ease: [.16, 1, .3, 1] }}><NeonCipher value={line} block/></motion.span></span>)}</h1><p>Your independent guide to the people, places and gameplay of Grand Theft Auto VI.</p><div className="home-opening-actions"><a className="va-opening-cta" href="#start-here">Explore the atlas <ArrowDown size={18}/></a><button type="button" className="compact-hero-search" data-testid="home-search" onClick={()=>open({type:'search'})}><Search size={18} aria-hidden="true"/> Search GTA VI</button></div></div>
      <span className="va-opening-credit">LEONIDA</span>
    </section>
  </div>;
};
