import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Play } from 'lucide-react';
import { image } from '../data/catalog';
import { Reveal } from './AtlasUI';
import { Link } from 'react-router-dom';

export const RockstarRibbon = () => <Link className="rockstar-ribbon" to="/experience" data-testid="rockstar-ribbon"><span>GRAND THEFT AUTO VI</span><i>•</i><span>THE WORLD IN FRAME</span><ArrowRight size={14}/></Link>;

const OfficialPoster = () => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, .5, 1], [.91, 1, 1.035]);
  const y = useTransform(scrollYProgress, [0, 1], [35, -35]);
  return <div className="rs-poster-section" id="rs-key-art" ref={ref}>
    <Reveal className="rs-chapter-mark"><span data-testid="rs-chapter-label">STEP INTO</span><h2 data-testid="rs-chapter-title">THE KEY ART</h2><span className="rs-chapter-line"/></Reveal>
    <motion.div className="rs-poster-frame" style={reduced ? {} : { scale, y }}><img src={image('rs-poster-2')} alt="Official Grand Theft Auto VI poster featuring Jason, Lucia and the people of Leonida" loading="lazy" data-testid="rs-official-poster"/></motion.div>
    <div className="rs-poster-info"><span data-testid="rs-poster-subtitle">Official promotional artwork · Rockstar Games</span></div>
    <a className="rs-down" href="#rs-only-in-leonida" aria-label="Explore the regions section" data-testid="rs-poster-down"><ChevronDown size={35}/></a>
  </div>;
};

const TrailerScene = ({ open }) => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '5%']);
  return <section className="rs-trailer-scene" id="rs-trailer" ref={ref} data-testid="rs-trailer-section">
    <motion.picture className="rs-trailer-art" style={reduced ? {} : { y }}><source media="(max-width: 650px)" srcSet={image('rs-launch-mobile')}/><img src={image('rs-launch')} alt="Official artwork of Jason and Lucia beside a red car at sunset in Leonida" loading="lazy"/></motion.picture>
    <div className="rs-trailer-shade"/>
    <Reveal className="rs-trailer-heading"><p data-testid="rs-trailer-watch-label">WATCH</p><h2 data-testid="rs-trailer-heading">TRAILER 2</h2></Reveal>
    <button className="rs-cinema-play" data-testid="rs-trailer-play" aria-label="Watch official Grand Theft Auto VI Trailer 2" onClick={() => open({ type: 'trailer' })}><Play size={37} fill="currentColor" strokeWidth={1}/></button>
    <div className="rs-scene-bottom"><span data-testid="rs-trailer-credit">ARTWORK © ROCKSTAR GAMES</span><span data-testid="rs-trailer-caption">JASON DUVAL & LUCIA CAMINOS</span><a href="#rs-key-art" data-testid="rs-trailer-next" aria-label="View the key art"><ArrowDown size={19}/></a></div>
  </section>;
};

const WorldFeature = ({ open }) => <section className="rs-editorial" id="rs-only-in-leonida" data-testid="rs-editorial-section">
  <Reveal className="rs-editorial-intro"><span data-testid="rs-editorial-eyebrow">ROCKSTAR GAMES</span><h2 data-testid="rs-editorial-heading">BEYOND THE CITY<br/><em>LEONIDA.</em></h2><p data-testid="rs-editorial-description">Six corners of Leonida, introduced in Rockstar’s GTA VI material.</p></Reveal>
  <div className="experience-editorial-grid" data-testid="experience-editorial-grid"><Reveal data-card="feature" data-card-action className="rs-feature rs-leonida-feature"><picture><source media="(max-width: 650px)" srcSet={image('rs-leonida-mobile')}/><img src={image('rs-leonida')} alt="A Leonida resident relaxing on a pink flamingo float in a swimming pool" loading="lazy"/></picture><div className="rs-feature-shade"/><div className="rs-feature-copy"><span data-testid="rs-leonida-category">Regions</span><h3 data-testid="rs-leonida-title">Leonida</h3><p data-testid="rs-leonida-description">City streets, island roads, wetlands and mountain country.</p><button className="rs-pill" data-testid="rs-leonida-explore" onClick={() => open({ type: 'map' })}>Open region map <ArrowRight size={17}/></button></div></Reveal>
  <Reveal data-card="feature" data-card-action className="rs-feature rs-screens-feature"><img src={image('rs-screens')} alt="Lucia and Jason under the neon lights of a Vice City nightclub" loading="lazy"/><div className="rs-feature-shade"/><div className="rs-feature-copy"><span data-testid="rs-screens-category">Official images</span><h3 data-testid="rs-screens-title">GTA VI<br/>Screenshots</h3><p data-testid="rs-screens-description">Every frame has a full-size view and a traceable source.</p><Link to="/screenshots" className="rs-pill" data-testid="rs-screens-explore">Browse the frames <ArrowRight size={17}/></Link></div></Reveal></div>
  <div className="rs-editorial-end"><span data-testid="rs-editorial-source">OFFICIAL ARTWORK & SCREENSHOTS © ROCKSTAR GAMES</span><a href="https://www.rockstargames.com/VI" target="_blank" rel="noreferrer" data-testid="rs-visit-official">Visit the official GTA VI website <ArrowUpRight size={15}/></a></div>
</section>;

export const RockstarExperience = ({ open }) => <section className="rockstar-experience" id="experience" data-testid="rockstar-experience"><TrailerScene open={open}/><OfficialPoster/><WorldFeature open={open}/></section>;