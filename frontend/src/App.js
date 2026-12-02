import { useEffect, useLayoutEffect, useRef } from 'react';
import { BrowserRouter, Link, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import { Toaster } from 'sonner';
import { useAtlas } from './hooks/useAtlas';
import { useCinematicEffects } from './hooks/useCinematicEffects';
import { useCardFlight } from './hooks/useCardFlight';
import { KineticTitle } from './components/KineticTitle';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Characters } from './components/Stories';
import { Footer } from './components/Gallery';
import { RockstarExperience } from './components/RockstarExperience';
import { CompactDirectory, CompactNewsMedia, HomeMapCard } from './components/TownEdition';
import { Overlays } from './components/Overlays';
import { sections, sectionById } from './data/sections';
import { entries, trophyResearchReport } from './data/portal';
import {inlinePath} from './data/inlineCatalogue.mjs';
import {trophyRedirect} from './data/trophyResearch.mjs';
import {hideSpoiler} from './data/creatorRecords';
import { CompactFooter, PortalLayout } from './components/portal/PortalLayout';
import SectionPage from './components/portal/SectionPage';
import { MapPage } from './components/portal/MapPage';
import CanonicalScopes from './components/portal/CanonicalScopes';
import {legacyDestination,scopeFor} from './data/canonicalNavigation.mjs';
import {RadioStationDetail} from './components/portal/RadioDirectory';
import {radioForPath} from './components/portal/radioDirectory.mjs';
import DetailPage from './components/portal/DetailPage';
import 'lenis/dist/lenis.css';
import './App.css';
import './Town.css';
import './Rockstar.css';
import './Polish.css';
import './Portal.css';
import './TownEdition.css';
import './Nightfall.css';
import './Dossier.css';
import './Cinematic.css';
import './NeonCipher.css';
import './Smooth.css';
import './Catalogue.css';
import './SiteUI.css';
import './Performance.css';
import './TownFidelity.css';
import './RockstarCards.css';
import './LocationThemes.css';
import './VisualArchitecture.css';
import './EditorialPages.css';
import './EditorialPolish.css';
import './CinematicChapters.css';
import './ArtDirection.css';
import './HomeRefinement.css';
import './CompactHome.css';
import './TitleOnly.css';
import './HomeHierarchy.css';
import './LaunchHome.css';
import './CinematicHomeV2.css';
import './UniversalCinematic.css';
import './EditorialChaptersV2.css';
import './EditorialV3.css';
import './ExperienceTools.css';
import './SearchEditorial.css';
import './UniversalDesignSystem.css';
import './PauseDesign.css';
import './TownInterior.css';
import './TownResponsive.css';
import './FusionHomepage.css';
import './ControlRoom.css';
import './CinemaEdition.css';
import './TownSystem.css';

function AtlasApp() {
  const atlas = useAtlas();
  const reduced = useReducedMotion();
  const { pathname, hash, search } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/';
  const cinematicRoot = useRef(null);
  useCinematicEffects(cinematicRoot, path, reduced);
  const legacySection = sections.find(s => s.path === path);
  const scopedSection = scopeFor(path,search,sections);
  const section = scopedSection || legacySection;
  const item = entries.find(e => e.path === path);
  const radioStation=radioForPath(path);
  const hiddenVehicle=hideSpoiler(item,atlas.spoilers);
  useCardFlight(path,hiddenVehicle?undefined:item?.id);
  const home = path === '/';
  const fullscreenMap = path === '/map';
  const experience = scopedSection?.id === 'experience';
  let area = section || (radioStation?sectionById.radio:sectionById[item?.collections[0]]);
  while (area?.parent) area = sectionById[area.parent];
  const editorialTheme=radioStation||section?.id==='radio'||item?.collections?.some(id=>id.startsWith('archive/music'))?'music':section?.id==='game/editions'||item?.collections?.includes('game/editions')?'editions':area?.id==='news'?'news':area?.id==='media'||experience?'media':'atlas';
  useLayoutEffect(() => {
    window.scrollTo({top:0,behavior:'instant'});
    if(hash) requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView());
  }, [pathname, hash, search]);
  useEffect(() => {
    document.title = `${(hiddenVehicle?'Hidden entry':item?.title) || radioStation?.title || section?.title || (home?'Leonida Unfiltered':'Page not found')} — Vice Atlas`;
  }, [item, section, path, hiddenVehicle, radioStation, home]);
  useEffect(() => {
    if (reduced || fullscreenMap) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: true, autoRaf: true, prevent: node => node.hasAttribute('data-lenis-prevent') });
    return () => lenis.destroy();
  }, [reduced, fullscreenMap]);
  const redirect=trophyRedirect(path,trophyResearchReport.aliases)||inlinePath(item);
  if(redirect)return <Navigate replace to={redirect.includes('#')?redirect.split('#')[0]+search+'#'+redirect.split('#')[1]:redirect+search+hash}/>;
  const migration=path==='/directory'?legacyDestination('directory',search,hash):legacySection&&legacyDestination(legacySection.id,search,hash);
  if(migration)return <Navigate replace to={migration}/>;
  if(fullscreenMap)return <div className="atlas-app va-architecture va-fullscreen-map-root" data-atlas-area="explore" data-route-layout="collection"><main id="main-content" data-testid="main-content"><MapPage/></main></div>;
  return <MotionConfig reducedMotion="user"><div ref={cinematicRoot} className={`atlas-app va-architecture ${!home?'portal-mode':''}`} data-atlas-area={home?'home':area?.id||(experience?'experience':'general')} data-editorial-theme={editorialTheme} data-route-layout={home?'home':experience?'experience':section?'collection':(item||radioStation)?'record':'state'}>
    <a href="#main-content" className="skip-link" data-testid="skip-content">Skip to content</a>
    <Navigation {...atlas}/>
    <main id="main-content" tabIndex={-1} data-testid="main-content">{home?<><Hero {...atlas}/><CompactDirectory/><Characters {...atlas}/><CompactNewsMedia/><HomeMapCard/></>:experience?<div className="experience-page va-editorial-page"><CanonicalScopes path={path} selected={scopedSection}/><header className="experience-page-heading"><Link to="/media" data-testid="experience-back">← Media</Link><h1 data-testid="experience-title"><KineticTitle value="THE GTA VI EXPERIENCE"/></h1></header><RockstarExperience {...atlas}/></div>:<PortalLayout><div key={path+search} className="cinema-route va-editorial-page">{radioStation?<RadioStationDetail row={radioStation} atlas={atlas}/>:section?<SectionPage section={section} atlas={atlas} canonicalPath={scopedSection?null:path} scopeControls={<CanonicalScopes path={path} selected={scopedSection}/>}/>:hiddenVehicle?<div className="portal-empty va-route-state"><h1>Spoiler-protected entry</h1><p>This file contains story-sensitive information.</p><button className="portal-button" onClick={()=>atlas.setSpoilers(true)}>Show spoilers</button><Link to={sectionById[item?.collections[0]]?.path||"/"}>Browse collection</Link></div>:item?<DetailPage item={item} atlas={atlas}/>:<div className="portal-not-found" data-testid="not-found"><span className="portal-kicker">404 · Off the map</span><h1 data-testid="not-found-title">Wrong turn, pal.</h1><p>This page may have moved. Search the atlas to find the file you were looking for.</p><div className="va-recovery-actions"><button type="button" className="portal-button" data-testid="not-found-search" onClick={()=>atlas.open({type:'search'})}>Search the atlas</button><Link to="/" className="portal-button" data-testid="not-found-directory">Back home</Link></div></div>}</div></PortalLayout>}</main>
    {home?<Footer {...atlas}/>:<CompactFooter hideLegal={path==='/guides/faq'}/>}<Overlays {...atlas}/>
    <Toaster theme="dark" position="bottom-right" richColors/>
  </div></MotionConfig>;
}

export default function App() { return <BrowserRouter basename={process.env.PUBLIC_URL || '/'}><AtlasApp/></BrowserRouter>; }
