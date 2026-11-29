import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Crosshair, Radio, Tv, Tag, Music, PawPrint, Play } from 'lucide-react';
import { image } from '../data/catalog';
import { Reveal } from './AtlasUI';
import { quickDestinations } from './homeContent.mjs';
import { sectionById } from '../data/sections';
const quickIcons={Crosshair,Radio,Tv,Tag,Music,PawPrint};

// The Explore More cards always have a bundled, subject-specific cover.
const quickCovers={
 '/weapons':'weapon-556',
 '/radio':'radio-flash-fm',
 '/television':'rs-media',
 '/brands':'car-cheetah',
 '/nightlife':'vice_city_06',
 '/animals':'grassrivers_03',
};
export const QuickDestinations = () => <section className="town-destinations explore-more" data-testid="quick-destinations"><div><h2 className="portal-kicker" data-testid="quick-destinations-heading">Explore More</h2><Link to="/directory" data-testid="home-all-pages">Full index <ArrowUpRight size={15}/></Link></div><nav aria-label="Quick destinations">{quickDestinations.map(([label,path,icon])=>{const Icon=quickIcons[icon];const fallback=image(quickCovers[path]);const section=sectionById[path.slice(1)];const primary=section?.imageEvidence==='representative'?section.image:fallback;return <Link data-card="compact" data-card-action className="quick-photo-card" to={path} key={path} data-testid={`quick-${path.slice(1).replaceAll('/','-')}`}><img className="quick-card-photo" src={primary} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={e=>{if(e.currentTarget.getAttribute('src')!==fallback)e.currentTarget.src=fallback;}}/><Icon size={19}/><span>{label}</span><ArrowUpRight size={15}/></Link>;})}</nav></section>;

export const ExperienceTeaser = () => <section className="town-experience-teaser" data-testid="home-experience-teaser"><picture><img src={image('jason_and_lucia_01')} alt="Jason and Lucia in Grand Theft Auto VI" loading="lazy"/></picture><div className="town-experience-shade"/><Reveal className="town-experience-copy"><span className="portal-kicker" data-testid="experience-teaser-category">GRAND THEFT AUTO VI</span><h2 data-testid="experience-teaser-heading">A CLOSER<br/>LOOK.</h2><div><Link to="/experience" data-testid="home-enter-experience">Step into Leonida <ArrowRight size={17}/></Link><Link to="/videos/trailer-2" data-testid="home-experience-trailer"><Play size={15} fill="currentColor"/> Trailer 2</Link></div></Reveal><span className="town-experience-credit" data-testid="home-experience-credit">OFFICIAL ARTWORK © ROCKSTAR GAMES</span></section>;