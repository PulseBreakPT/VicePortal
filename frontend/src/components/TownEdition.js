import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Map, Film, Users, CarFront, Crosshair, Gamepad2, Trophy, Play, ChevronDown, ChevronRight, ListChecks, ScanEye, Wallet, Newspaper, PlayCircle } from 'lucide-react';
import { image } from '../data/catalog';
import { Reveal } from './AtlasUI';
import { quickDestinations, mapDestination, popularDestinations, compactGroups, compactNewsMedia } from './homeContent.mjs';
const quickIcons={Map,Film,Users,CarFront,Crosshair,Gamepad2,Trophy};

// Bundled editorial covers are independent of external hosts; media and brands are representative.
const quickCovers={
 '/trophies':'vice_city_12',
 '/missions':'story-preview',
 '/characters':'jason_and_lucia_01',
 '/vehicles':'vice_city_24',
 '/weapons':'weapon-556',
 '/guides/cheats':'vice_city_06',
};
export const QuickDestinations = () => <section id="start-here" className="town-destinations explore-more" data-testid="quick-destinations"><div><h2 className="portal-kicker" data-testid="quick-destinations-heading">Start Here</h2></div><nav aria-label="Most useful destinations">{quickDestinations.map(([label,path,icon])=>{const Icon=quickIcons[icon];const cover=image(quickCovers[path]);return <Link data-card="feature" data-card-action className={`quick-photo-card${path==='/missions'||path==='/vehicles'?' quick-featured':''}`} to={path} key={path} data-testid={`quick-${path.slice(1).replaceAll('/','-')}`}><img className="quick-card-photo" src={cover} alt="" loading="eager" decoding="async"/><Icon size={19} aria-hidden="true"/><span>{label}</span><ArrowUpRight size={15} aria-hidden="true"/></Link>;})}</nav></section>;

export const ExperienceTeaser = () => <section id="home-film" className="town-experience-teaser home-film-chapter" data-testid="home-experience-teaser"><picture><img src={image('rs-trailer2')} alt="Grand Theft Auto VI Trailer 2 official artwork" loading="lazy" decoding="async"/></picture><div className="town-experience-shade"/><Reveal className="town-experience-copy"><span className="portal-kicker" data-testid="experience-teaser-category">GRAND THEFT AUTO VI</span><h2 data-testid="experience-teaser-heading">Grand Theft Auto VI<br/><span>Trailer 2</span></h2><div><Link to="/videos/trailer-2" data-testid="home-experience-trailer"><Play size={18} fill="currentColor" aria-hidden="true"/> Watch trailer</Link><Link to="/experience" data-testid="home-enter-experience">Explore the experience <ArrowRight size={17}/></Link></div></Reveal><span className="town-experience-credit" data-testid="home-experience-credit">OFFICIAL ARTWORK © ROCKSTAR GAMES</span></section>;

// The editorial Map card closes the catalogue index, directly before the footer.
export const HomeMapCard=()=> <section className="home-map-section vf-map-finale" aria-label="Interactive map" data-testid="home-map-section">
 <Link to={mapDestination} className="home-map-card" data-card="feature" data-card-action data-testid="home-map-card">
  <img src={image('rs-feature2')} alt="" loading="lazy" decoding="async"/>
  <span className="home-map-shade"/><span className="home-map-copy"><small>THE STATE AT A GLANCE</small><strong>Follow the coast.</strong><span>Open the interactive map</span></span>
  <span className="vf-finale-contours" aria-hidden="true"/><span className="home-map-arrow" aria-hidden="true"><ArrowUpRight size={24}/></span>
 </Link>
</section>;

const compactIcons={Gamepad2,CarFront,ListChecks,ScanEye,Users,Wallet,Newspaper,PlayCircle};
const covers=['vice_city_06','vice_city_24','story-preview','grassrivers_03','jason_and_lucia_01','garage-preview'];
const mediaCovers=['vice_city_11','rs-media'];
export const CompactDirectory=()=> <section id="start-here" className="ultra-directory vf-directory" data-testid="compact-directory">
 <section aria-labelledby="popular-heading"><div className="vf-chapter-heading"><span className="vf-overline"><i/> QUICK ACCESS</span><h2 id="popular-heading" className="ultra-heading">Start exploring.</h2><p>Pick a route into the city, from the first mission to the right ride.</p></div>
 <nav className="ultra-popular" aria-label="Popular destinations" data-testid="quick-destinations">{popularDestinations.map(([title,path,icon],i)=>{const Icon=compactIcons[icon];return <Link key={path} to={path} className="ultra-quick-link" data-testid={'quick-'+path.slice(1).replaceAll('/','-')}><img src={image(covers[i])} width="220" height="180" alt="" loading="lazy" decoding="async"/><span><Icon size={18} aria-hidden="true"/>{title}</span></Link>;})}</nav></section>
 <section className="vf-archive" aria-labelledby="database-heading"><div className="vf-chapter-heading"><span className="vf-overline"><i/> LEONIDA ON FILE</span><h2 id="database-heading" className="ultra-heading">The database.</h2><p>Browse seven collections, from neighbourhoods and nightlife to missions, trophies and gear.</p></div>
 <div className="ultra-groups" data-testid="compact-groups">{compactGroups.map((group,i)=><details key={group.title} name="atlas-home-directory" data-testid={'compact-group-'+i}><summary><span>{group.title}</span><small>{group.links.length}</small><ChevronDown size={18} aria-hidden="true"/></summary><ul>{group.links.map(([title,path])=><li key={path}><Link to={path}><span>{title}</span><ChevronRight size={15} aria-hidden="true"/></Link></li>)}</ul></details>)}</div></section>
</section>;
export const CompactNewsMedia=()=> <section id="home-film" className="ultra-news vf-media" data-testid="compact-news-media" aria-labelledby="news-media-heading">
 <div className="vf-chapter-heading"><span className="vf-overline"><i/> NEWS &amp; MEDIA</span><h2 id="news-media-heading" className="ultra-heading">The Vice Wire.</h2><p>New stories, official footage and a closer look at Leonida.</p></div>
 <nav aria-label="News and media">{compactNewsMedia.map(([title,path,icon],i)=>{const Icon=compactIcons[icon];return <Link key={path} to={path}><img src={image(mediaCovers[i])} width="1280" height="720" alt="" loading="lazy" decoding="async"/><span><Icon size={20} aria-hidden="true"/>{title}</span><ChevronRight size={18} aria-hidden="true"/></Link>;})}</nav>
</section>;
