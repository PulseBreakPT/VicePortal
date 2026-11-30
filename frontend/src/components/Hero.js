import { useNavigate } from 'react-router-dom';
import { atlasTools } from './homeContent.mjs';
import { NeonCipher } from './NeonCipher';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, BookOpen, CarFront, CheckCircle2, Crosshair, Send, Play } from 'lucide-react';
import { image } from '../data/catalog';

const toolIcons={BookOpen,CarFront,CheckCircle2,Crosshair,Send};
export const pauseItems=atlasTools.map(item=>({...item,icon:toolIcons[item.icon]}));


export const Hero = ({ children }) => {
  const navigate=useNavigate();
  const [selected, setSelected] = useState(pauseItems[0].id);
  const [time, setTime] = useState('');
  const reduced = useReducedMotion();
  const rowRefs = useRef([]);
  const sceneRef = useRef(null);
  const {scrollYProgress:sceneProgress}=useScroll({target:sceneRef,offset:['start start','end start']});
  const sceneY=useTransform(sceneProgress,[0,1],[0,70]);
  const active = pauseItems.find(item => item.id === selected);
  useEffect(() => { const update = () => setTime(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }).format(new Date())); update(); const interval = setInterval(update, 30000); return () => clearInterval(interval); }, []);
  const activate = item => navigate(item.path);
  const onKeyDown = (event, index) => { if (['ArrowDown', 'ArrowUp'].includes(event.key)) { event.preventDefault(); const next = (index + (event.key === 'ArrowDown' ? 1 : -1) + pauseItems.length) % pauseItems.length; setSelected(pauseItems[next].id); rowRefs.current[next]?.focus(); } };
  return <div id="home" className="va-home-opening" data-testid="hero-section">
    <section ref={sceneRef} className="va-opening-scene" aria-labelledby="vice-opening-title">
      <motion.picture className="va-opening-art" style={reduced?{}:{y:sceneY}}><source media="(max-width:650px)" srcSet={image('rs-launch-mobile')}/><img src={image('rs-launch')} alt="" fetchPriority="high" decoding="async"/></motion.picture>
      <div className="va-opening-shade"/>
      <div className="va-opening-copy"><span className="pause-overline">YOUR INDEPENDENT GTA VI FIELD GUIDE</span><h1 id="vice-opening-title" className="pause-title" data-testid="hero-heading">{['LEONIDA', 'UNFILTERED'].map((line, i) => <span className="pause-mask" key={line}><motion.span initial={reduced ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: .85, delay: .12 + i * .1, ease: [.16, 1, .3, 1] }}><NeonCipher value={line} block/></motion.span></span>)}</h1><p>Your independent guide to the people, places and gameplay of Grand Theft Auto VI.</p><div className="home-opening-actions"><a className="va-opening-cta" href="#start-here">Explore the atlas <ArrowDown size={18}/></a><a className="home-film-cta" href="#home-film" data-testid="home-film-jump"><Play size={16} fill="currentColor" aria-hidden="true"/> Watch the trailer</a></div></div>
      <span className="va-opening-credit">LEONIDA</span>
    </section>
    {children}
    <section id="atlas-tools" className="pause-home" aria-label="Interactive atlas tools">
    <div className="pause-column"><div className="pause-title-area"><h2 className="va-tools-heading">ATLAS TOOLS.</h2><p className="va-pause-intro">Explore Leonida, discover the files and keep track of your journey.</p><div className="pause-hud" data-testid="hero-hud"><span className="hud-place">EASTERN TIME</span><strong data-testid="eastern-time">{time}</strong></div></div>
    <ol className="pause-menu" aria-label="Your window into GTA VI">{pauseItems.map((item, i) => <motion.li initial={reduced ? false : { opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .25 + i * .055, duration: .45 }} key={item.id}><button ref={node => { rowRefs.current[i] = node; }} className={`pause-row ${selected === item.id ? 'selected' : ''}`} data-testid={`pause-${item.id}`} data-home-destination={item.path} onMouseEnter={() => setSelected(item.id)} onFocus={() => setSelected(item.id)} onKeyDown={event => onKeyDown(event, i)} onClick={() => activate(item)}>{selected === item.id && <motion.span className="pause-selection" layoutId={reduced ? undefined : 'pause-menu-selection'} transition={{ type: 'spring', stiffness: 460, damping: 39 }} aria-hidden="true"/>}<span className="pause-row-index" aria-hidden="true">{i+1}.</span><item.icon className="pause-row-icon" size={19} strokeWidth={1.9}/><span className="pause-row-copy"><strong>{item.title}</strong>{item.caption && <span>{item.caption}</span>}</span><ArrowUpRight className="pause-row-arrow" size={18} aria-hidden="true"/><img src={image(item.thumb)} alt="" className="pause-thumbnail"/></button></motion.li>)}</ol></div>
    <div className="pause-art" data-testid="pause-art" aria-hidden="true"><AnimatePresence mode="sync"><motion.div className="pause-photo-button home-tool-preview" key={active.id} initial={reduced?false:{opacity:0,scale:1.025,filter:'blur(2px)'}} animate={{opacity:1,scale:1,filter:'blur(0px)'}} exit={{opacity:reduced?1:0}} transition={{duration:reduced?0:.38,ease:[.2,.8,.2,1]}}><img src={image(active.thumb)} alt=""/></motion.div></AnimatePresence></div>
    <a href="#world" data-testid="pause-jump-down" className="pause-scroll"><ArrowDown size={13}/> EXPLORE LEONIDA</a>
  </section></div>;
};
