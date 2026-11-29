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
export const QuickDestinations = () => <section id="start-here" className="town-destinations explore-more" data-testid="quick-destinations"><div><h2 className="portal-kicker" data-testid="quick-destinations-heading">Start Here</h2><Link to="/directory" data-testid="home-all-pages">Full index <ArrowUpRight size={15}/></Link></div><nav aria-label="Most useful destinations">{quickDestinations.map(([label,path,icon])=>{const Icon=quickIcons[icon];const cover=image(quickCovers[path]);return <Link data-card="compact" data-card-action className="quick-photo-card" to={path} key={path} data-testid={`quick-${path.slice(1).replaceAll('/','-')}`}><img className="quick-card-photo" src={cover} alt="" loading="eager" decoding="async"/><Icon size={19} aria-hidden="true"/><span>{label}</span><ArrowUpRight size={15} aria-hidden="true"/></Link>;})}</nav></section>;

export const ExperienceTeaser = () => <section className="town-experience-teaser" data-testid="home-experience-teaser"><picture><img src={image('jason_and_lucia_01')} alt="Jason and Lucia in Grand Theft Auto VI" loading="lazy"/></picture><div className="town-experience-shade"/><Reveal className="town-experience-copy"><span className="portal-kicker" data-testid="experience-teaser-category">GRAND THEFT AUTO VI</span><h2 data-testid="experience-teaser-heading">A CLOSER<br/>LOOK.</h2><div><Link to="/experience" data-testid="home-enter-experience">Step into Leonida <ArrowRight size={17}/></Link><Link to="/videos/trailer-2" data-testid="home-experience-trailer"><Play size={15} fill="currentColor"/> Trailer 2</Link></div></Reveal><span className="town-experience-credit" data-testid="home-experience-credit">OFFICIAL ARTWORK © ROCKSTAR GAMES</span></section>;
