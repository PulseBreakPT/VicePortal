import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Map, Film, Users, CarFront, Crosshair, Gamepad2, Play } from 'lucide-react';
import { image } from '../data/catalog';
import { Reveal } from './AtlasUI';
import { quickDestinations } from './homeContent.mjs';
const quickIcons={Map,Film,Users,CarFront,Crosshair,Gamepad2};

// Bundled editorial covers are independent of external hosts; media and brands are representative.
const quickCovers={
 '/map':'vice_city_11',
 '/missions':'story-preview',
 '/characters':'jason_and_lucia_01',
 '/vehicles':'vice_city_24',
 '/weapons':'weapon-556',
 '/guides/cheats':'vice_city_06',
};
export const QuickDestinations = () => <section id="start-here" className="town-destinations explore-more" data-testid="quick-destinations"><div><h2 className="portal-kicker" data-testid="quick-destinations-heading">Start Here</h2><Link to="/directory" data-testid="home-all-pages">Full index <ArrowUpRight size={15}/></Link></div><nav aria-label="Most useful destinations">{quickDestinations.map(([label,path,icon])=>{const Icon=quickIcons[icon];const cover=image(quickCovers[path]);return <Link data-card="feature" data-card-action className={`quick-photo-card${path==='/map'||path==='/vehicles'?' quick-featured':''}`} to={path} key={path} data-testid={`quick-${path.slice(1).replaceAll('/','-')}`}><img className="quick-card-photo" src={cover} alt="" loading="eager" decoding="async"/><Icon size={19} aria-hidden="true"/><span>{label}</span><ArrowUpRight size={15} aria-hidden="true"/></Link>;})}</nav></section>;

export const ExperienceTeaser = () => <section id="home-film" className="town-experience-teaser home-film-chapter" data-testid="home-experience-teaser"><picture><img src={image('rs-trailer2')} alt="Grand Theft Auto VI Trailer 2 official artwork" loading="lazy" decoding="async"/></picture><div className="town-experience-shade"/><Reveal className="town-experience-copy"><span className="portal-kicker" data-testid="experience-teaser-category">GRAND THEFT AUTO VI</span><h2 data-testid="experience-teaser-heading">Grand Theft Auto VI<br/><span>Trailer 2</span></h2><div><Link to="/videos/trailer-2" data-testid="home-experience-trailer"><Play size={18} fill="currentColor" aria-hidden="true"/> Watch trailer</Link><Link to="/experience" data-testid="home-enter-experience">Explore the experience <ArrowRight size={17}/></Link></div></Reveal><span className="town-experience-credit" data-testid="home-experience-credit">OFFICIAL ARTWORK © ROCKSTAR GAMES</span></section>;
