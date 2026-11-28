import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Play } from 'lucide-react';
import { image, officialFilms } from '../data/catalog';
import { Reveal } from './AtlasUI';
import { Link } from 'react-router-dom';

export const RockstarRibbon = () => <Link className="rockstar-ribbon" to="/experience" data-testid="rockstar-ribbon"><span>GRAND THEFT AUTO VI</span><i>•</i><span>THE WORLD IN FRAME</span><ArrowRight size={14}/></Link>;

const OfficialPoster = () => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, .5, 1], [.91, 1, 1.035]);
  const y = useTransform(scrollYProgress, [0, 1], [35, -35]);
  return <div className="rs-poster-section" ref={ref}>
    <Reveal className="rs-chapter-mark"><span data-testid="rs-chapter-label">STEP INTO</span><h2 data-testid="rs-chapter-title">THE KEY ART</h2><span className="rs-chapter-line"/></Reveal>
    <motion.div className="rs-poster-frame" style={reduced ? {} : { scale, y }}><img src={image('rs-poster-2')} alt="Official Grand Theft Auto VI poster featuring Jason, Lucia and the people of Leonida" loading="lazy" data-testid="rs-official-poster"/></motion.div>
    <div className="rs-poster-info"><div><span data-testid="rs-poster-subtitle">OFFICIAL PROMOTIONAL ARTWORK</span></div></div>
    <a className="rs-down" href="#rs-trailer" aria-label="Explore the cinematic trailer section" data-testid="rs-poster-down"><ChevronDown size={35}/></a>
  </div>;
};

const TrailerScene = () => {
  const [selected,setSelected]=useState('launch-trailer');
  const [playing,setPlaying]=useState(false);
  const film=officialFilms.find(f=>f.id===selected)||officialFilms[0];
  const {videoId}=film;
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '5%']);
  return <section className="rs-trailer-scene" id="rs-trailer" ref={ref} data-testid="rs-trailer-section">
    <motion.picture className="rs-trailer-art" style={reduced ? {} : { y }}>{film.mobilePhoto&&<source media="(max-width: 650px)" srcSet={image(film.mobilePhoto)}/>}<img src={image(film.photo)} alt="Official GTA VI promotional artwork" loading="lazy"/></motion.picture>
    <div className="rs-trailer-shade"/>
    <Reveal className="rs-trailer-heading"><p data-testid="rs-trailer-watch-label">WATCH</p><h2 data-testid="rs-trailer-heading">{film.title.toUpperCase()}</h2></Reveal>
    {playing?<div className="rs-inline-player"><iframe key={videoId} title={'Official GTA VI '+film.title} src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/><button type="button" className="rs-player-close" onClick={()=>setPlaying(false)} aria-label="Close trailer player">Close ×</button></div>:<button className="rs-cinema-play" data-testid="rs-trailer-play" aria-label={'Watch official Grand Theft Auto VI '+film.title} onClick={() => setPlaying(true)}><Play size={37} fill="currentColor" strokeWidth={1}/></button>}
    <div className="rs-trailer-controls" role="group" aria-label="Choose official trailer">{officialFilms.map(f=><button type="button" key={f.id} aria-pressed={selected===f.id} onClick={()=>{setSelected(f.id);setPlaying(false);}} data-testid={'rs-select-'+f.id}>{f.title}</button>)}<a href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noreferrer">Watch on YouTube <ArrowUpRight size={14}/></a></div>
    <div className="rs-scene-bottom"><span data-testid="rs-trailer-credit">ARTWORK © ROCKSTAR GAMES</span><span data-testid="rs-trailer-caption">{film.date}</span><a href="#rs-only-in-leonida" data-testid="rs-trailer-next" aria-label="View the regions section"><ArrowDown size={19}/></a></div>
  </section>;
};

const WorldFeature = ({ open }) => <section className="rs-editorial" id="rs-only-in-leonida" data-testid="rs-editorial-section">
  <Reveal className="rs-editorial-intro"><span data-testid="rs-editorial-eyebrow">ROCKSTAR GAMES</span><h2 data-testid="rs-editorial-heading">BEYOND THE CITY<br/><em>LEONIDA.</em></h2><p data-testid="rs-editorial-description">Six corners of Leonida, introduced in Rockstar’s GTA VI material.</p></Reveal>
  <Reveal className="rs-feature rs-leonida-feature"><picture><source media="(max-width: 650px)" srcSet={image('rs-leonida-mobile')}/><img src={image('rs-leonida')} alt="A Leonida resident relaxing on a pink flamingo float in a swimming pool" loading="lazy"/></picture><div className="rs-feature-shade"/><div className="rs-feature-copy"><span data-testid="rs-leonida-category">Regions</span><h3 data-testid="rs-leonida-title">Leonida</h3><p data-testid="rs-leonida-description">City streets, island roads, wetlands and mountain country.</p><button className="rs-pill" data-testid="rs-leonida-explore" onClick={() => open({ type: 'map' })}>Open region map <ArrowRight size={17}/></button></div></Reveal>
  <Reveal className="rs-feature rs-screens-feature"><img src={image('rs-screens')} alt="Lucia and Jason under the neon lights of a Vice City nightclub" loading="lazy"/><div className="rs-feature-shade"/><div className="rs-feature-copy"><span data-testid="rs-screens-category">Official images</span><h3 data-testid="rs-screens-title">GTA VI<br/>Screenshots</h3><p data-testid="rs-screens-description">Every frame has a full-size view and a traceable source.</p><Link to="/screenshots" className="rs-pill" data-testid="rs-screens-explore">Browse the frames <ArrowRight size={17}/></Link></div></Reveal>
  <Reveal className="rs-feature rs-music-feature"><img src={image('vice_city_06')} alt="Official Vice City nightlife imagery" loading="lazy" decoding="async"/><div className="rs-feature-shade"/><div className="rs-feature-copy"><span>Music / Radio</span><h3>The sound<br/>of Leonida</h3><p>Discover the official soundtrack, score and radio stations.</p><div className="rs-music-actions"><a className="rs-pill" href="https://www.rockstargames.com/VI/music" target="_blank" rel="noreferrer">Official music <ArrowUpRight size={17}/></a><Link to="/radio" className="rs-pill">Radio archive <ArrowRight size={17}/></Link></div></div></Reveal>
  <div className="rs-editorial-end"><span data-testid="rs-editorial-source">OFFICIAL ARTWORK & SCREENSHOTS © ROCKSTAR GAMES</span><a href="https://www.rockstargames.com/VI" target="_blank" rel="noreferrer" data-testid="rs-visit-official">Visit the official GTA VI website <ArrowUpRight size={15}/></a></div>
</section>;

export const RockstarExperience = ({ open }) => <section className="rockstar-experience" id="experience" data-testid="rockstar-experience"><OfficialPoster/><TrailerScene/><WorldFeature open={open}/></section>;