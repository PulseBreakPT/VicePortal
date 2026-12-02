import { Link } from 'react-router-dom';
import { ArrowUpRight, FileSearch, ArrowRight, HelpCircle, ChevronDown } from 'lucide-react';
import { entriesFor } from '../../data/portal';
import { vehicleFeedInfo } from '../../data/vehicleRecords';
import { sectionById,sections,descendantIds } from '../../data/sections';
import { entries } from '../../data/portal';
import CreditsPanel from './CreditsPanel';
import { scopesFor,routePlan } from '../../data/canonicalNavigation.mjs';
import { Breadcrumbs, PageHero, Subsections } from './PortalLayout';
import { CatalogGrid } from './CatalogGrid';
import {cataloguePresentation} from './cataloguePresentation.mjs';
import { MapPage } from './MapPage';
import { MediaContactSheet } from './MediaContactSheet';
import { LocationTitle, LocationBrowse } from './LocationBrowse';
import { ProgressPage } from './ProgressPage';
import { ComparePage } from './ComparePage';
import ViceFitsPage from './ViceFitsPage';
import RadioDirectory from './RadioDirectory';
import CheatsPage from './CheatsPage';
import TrophiesPage from './TrophiesPage';
import {inlineSection} from '../../data/inlineCatalogue.mjs';
import {cheatRoute} from './cheatsData.mjs';

const faq=[
  ['Is Vice Atlas an official website?','No. Vice Atlas is an independent fan companion.'],
  ['Which platforms are listed?','The official GTA VI site lists PlayStation 5 and Xbox Series X|S. Check current announcements for availability. No PC release is inferred here.'],
  ['Does this track my game save?','No. The checklist records your exploration of this atlas. It is not connected to GTA VI and does not calculate an in-game completion percentage.'],
  ['Where are my bookmarks stored?','In this browser’s local storage on this device. Another browser or device has a separate collection. Clearing site storage removes your saved entries and checklist.'],
  ['Why are some catalogs empty?','They have not yet received source-checked entries. An empty index is not a claim that the feature is absent from the game.'],
  ['Are community identifications official specifications?','No. Community catalog entries are labelled separately. Unverified prices, damage values, speeds and unlock requirements are not filled with guesses or statistics from another GTA game.'],
];
const Coverage = () => <section data-card="panel" className="coverage-section" data-testid="coverage-status"><div><span className="editorial-state-icon" aria-hidden="true"><FileSearch size={30}/></span><span className="editorial-kicker">ARCHIVE / COVERAGE</span><h2 data-testid="coverage-heading">Nothing on file yet.</h2></div><div><span className="coverage-status" data-testid="coverage-label">PENDING SOURCE CHECK</span><p data-testid="coverage-description">An empty catalogue is not evidence that the feature is missing from GTA VI.</p><p data-testid="coverage-policy">We do not fill gaps with data from other GTA games.</p><div><a href="https://www.rockstargames.com/VI" target="_blank" rel="noreferrer" data-testid="coverage-official-source">Official GTA VI site <ArrowUpRight size={16}/></a><Link to="/guides/getting-started/source-guide" data-testid="coverage-source-policy">Sources and verification <ArrowRight size={16}/></Link></div></div></section>;

// The unfiltered canonical catalogue includes every mapped taxonomy, without cloning records.
const custom=new Set(['map','progress','properties','radio','guides/fits','compare','weapons/compare','trophies','guides/cheats']);
const canonicalItems=new Map();
function collectionItems(section,path){
 if(!path||custom.has(section.id))return entriesFor(section.id);
 if(!canonicalItems.has(path)){
  const ids=new Set([section.id,...scopesFor(path,sections).filter(s=>routePlan(s.id)?.view!=='overview').map(s=>s.id)].flatMap(descendantIds));
  canonicalItems.set(path,entries.filter(e=>e.collections.some(c=>ids.has(c))||ids.has(inlineSection(e))));
 }
 return canonicalItems.get(path);
}
export default function SectionPage({section,atlas,canonicalPath,scopeControls}) {
  if(cheatRoute(section.id))return <><Breadcrumbs section={section}/><Subsections section={section}/>{scopeControls}<CheatsPage section={section} items={entriesFor('guides/cheats').filter(e=>inlineSection(e)==='guides/cheats')} atlas={atlas}/></>;
  const items=collectionItems(section,canonicalPath);
  if(section.id==='trophies')return <><Breadcrumbs section={section}/><Subsections section={section}/>{scopeControls}<TrophiesPage items={items} atlas={atlas}/></>;
  if(section.id==='radio')return <><Breadcrumbs section={section}/>{scopeControls}<RadioDirectory items={items} atlas={atlas}/></>;
  if(section.id==='guides/fits')return <><Breadcrumbs section={section}/><PageHero section={section} eyebrow="VICE FITS / LEONIDA STYLE" compact/><Subsections section={section}/>{scopeControls}<ViceFitsPage atlas={atlas}/></>;
  const progress=['progress','progress/checklist','saved'].includes(section.id);
  const compare=['compare','weapons/compare'].includes(section.id);
  const presentation=cataloguePresentation(section);
  const textHeader=presentation.mode==='list'&&!presentation.custom;
  const vehicleBrowse=section.id==='vehicles'&&canonicalPath==='/vehicles'&&items.length>0;
  const locationBrowse=section.id==='locations'&&canonicalPath==='/locations';
  const browseTarget=vehicleBrowse?'vehicle-catalogue-heading':undefined;
  return <><Breadcrumbs section={section}/>{locationBrowse?<LocationTitle section={section}/>:textHeader?<header className="adaptive-catalogue-heading" data-testid="adaptive-text-heading"><h1 data-testid="page-title">{section.title}</h1><p data-testid="page-description">{section.description}</p></header>:<PageHero section={section} compact={items.length>0&&!progress&&!compare} browseTarget={browseTarget}/>}<Subsections section={section}/>{section.id==='media'&&canonicalPath==='/media'&&<MediaContactSheet/>}{locationBrowse&&<LocationBrowse/>}{scopeControls}{section.id==='archive/progression'&&<div className="portal-return"><Link to="/trophies">Trophies &amp; achievements <ArrowRight size={17}/></Link></div>}{['guides/clothing','archive/fashion'].includes(section.id)&&<div className="portal-return"><Link to="/guides/fits">Build your look with Vice Fits <ArrowRight size={17}/></Link></div>}{section.id==='map'&&<MapPage/>}{progress&&<ProgressPage atlas={atlas} savedOnly={section.id==='saved'}/>} {compare&&<ComparePage weapons={section.id==='weapons/compare'} spoilers={atlas.spoilers}/>}
    {(!vehicleBrowse||!vehicleFeedInfo.complete)&&(section.id==='garage'||section.id==='vehicles'||section.id.startsWith('vehicles/'))&&<p className="portal-muted" data-testid="vehicle-catalogue-source">{vehicleFeedInfo.complete?'Vehicle catalogue.':`${vehicleFeedInfo.count} of ${vehicleFeedInfo.publicListCount} listed vehicles indexed; ${vehicleFeedInfo.hiddenCount} hidden by the source. Enable spoilers to view story-sensitive entries.`}</p>}
    {section.id==='guides/faq'&&<section className="faq-list" data-testid="faq-list"><header className="editorial-faq-intro"><span className="editorial-state-icon" aria-hidden="true"><HelpCircle size={28}/></span><div><span className="editorial-kicker">FIELD GUIDE / HELP</span><h2>Frequently asked questions</h2><p>Find out how the atlas, records and personal progress work.</p></div></header>{faq.map(([q,a],i)=><details key={q}><summary data-testid={`faq-question-${i}`}><span className="faq-number">{String(i+1).padStart(2,'0')}</span><span className="faq-question-text">{q}</span><span className="faq-indicator"><ChevronDown size={20}/></span></summary><p data-testid={`faq-answer-${i}`}>{a}</p></details>)}<a href="https://www.rockstargames.com/VI" target="_blank" rel="noreferrer" className="portal-source-link" data-testid="faq-source">Official GTA VI site <ArrowUpRight size={16}/></a></section>}
    {section.id==='guides/faq'&&items.some(inlineSection)&&<CatalogGrid items={items.filter(inlineSection)} atlas={atlas} section={section}/>}
    {section.id==='about'&&<CreditsPanel/>}{!progress&&!compare&&section.id!=='guides/faq'&&(items.length?<CatalogGrid items={items} atlas={atlas} section={section} headingId={browseTarget} title={vehicleBrowse?'Vehicle catalogue':section.id==='story'?'The faces behind the story':section.id==='media'?'Straight from the official archive':'The files'}/>:!['map','about'].includes(section.id)&&<Coverage/>)}
    {!items.length&&!progress&&!compare&&section.id!=='map'&&section.parent&&<div className="portal-return"><Link to={sectionById[section.parent].path} data-testid="return-parent">Explore {sectionById[section.parent].title}<ArrowRight size={17}/></Link></div>}
  </>;
}