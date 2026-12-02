import {sectionMedia} from '../../data/imageMatching.mjs';
import {TownSectionTabs} from '../TownMasthead';
import { NeonCipher } from '../NeonCipher';
import { Link } from 'react-router-dom';
import {useRef} from 'react';
import {motion,useReducedMotion,useScroll,useTransform} from 'framer-motion';
import { ArrowUpRight, ArrowDown, ChevronRight } from 'lucide-react';
import { sectionById } from '../../data/sections';
import { navigationGroups,navigationTitle,legacyDestination } from '../../data/canonicalNavigation.mjs';
import { entriesFor } from '../../data/portal';
import { Reveal } from '../AtlasUI';
import { rootOf } from './AtlasNavigation';

const tid=id=>id.replaceAll('/','-');
export const Breadcrumbs = ({section,item}) => {
  const parents=[];let current=section;while(current){parents.unshift(current);current=sectionById[current.parent];}
  return <nav className="portal-breadcrumbs" aria-label="Breadcrumb" data-testid="breadcrumbs"><Link to="/" data-testid="breadcrumb-home">Vice Atlas</Link>{parents.map(p=><span key={p.id}><ChevronRight size={11}/><Link to={legacyDestination(p.id)||p.path} data-testid={`breadcrumb-${tid(p.id)}`} aria-current={!item&&p.id===section?.id?'page':undefined}>{p.title}</Link></span>)}{item&&<span data-testid="breadcrumb-current"><ChevronRight size={11}/>{item.title}</span>}</nav>;
};
export const PortalLayout = ({children}) => <div className="portal-layout va-editorial-layout"><div className="portal-main">{children}</div></div>;

export const PageHero = ({section,eyebrow,children,compact=false,browseTarget}) => {
  const scene=useRef(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:scene,offset:['start start','end start']});
  const y=useTransform(scrollYProgress,[0,1],[0,32]);
  const records=browseTarget?0:entriesFor(section.id).length;
  const browse=()=>{
    const heading=document.getElementById(browseTarget);
    heading?.focus({preventScroll:true});
    heading?.scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'});
  };
  const media=section.imageEvidence?section:sectionMedia(section);
  const root=rootOf(section);const tool=['map','compare','weapons/compare','progress','progress/checklist','saved'].includes(section.id);
  const chapter=tool||section.id==='guides/fits'||section.id==='guides/faq'||section.id==='directory'?'utility':section.parent?'collection':'feature';
  return <section ref={scene} data-section-id={section.id} data-chapter-layout={chapter} data-scene-type={tool?'tool':section.id==='weapons'||section.id.startsWith('weapons/')?'object':'environment'} className={`portal-hero va-page-scene ${compact?'catalogue-hero':''} ${tool?'tool-hero':''} ${section.id==='weapons'||section.id.startsWith('weapons/')?'object-hero':''}`} data-testid="page-hero"><motion.img key={section.id} src={media.image} alt="" data-image-evidence={media.imageEvidence} title={media.imageSubject?`Representative: ${media.imageSubject}`:undefined} referrerPolicy="no-referrer" onError={e=>{if(e.currentTarget.dataset.imageEvidence!=="illustration"){e.currentTarget.src=media.imageFallback;e.currentTarget.title="Illustrative artwork";e.currentTarget.dataset.imageEvidence="illustration";}}} className="portal-hero-image" decoding="async" fetchPriority="high" style={reduced||tool?{}:{y}}/><div className="portal-hero-scrim"/><Reveal className="portal-hero-copy"><span className="portal-kicker" data-testid="page-kicker">{eyebrow||`VICE ATLAS / ${root?.title?.toUpperCase()||'LEONIDA'}`}</span><h1 data-testid="page-title"><NeonCipher value={section.title} block/></h1><p data-testid="page-description">{section.description}</p>{browseTarget?<button type="button" className="portal-button va-catalogue-jump" data-testid="browse-vehicles" onClick={browse}>Browse vehicles <ArrowDown size={16} aria-hidden="true"/></button>:<div className="portal-hero-meta" data-testid="page-meta">{records>0&&<span><NeonCipher value={String(records)} variant="number"/> {records===1?'entry':'entries'}</span>}</div>}{children}</Reveal><span className="portal-hero-index" aria-hidden="true">VICE<br/>ATLAS<span>VI</span></span>{chapter!=='utility'&&!browseTarget&&<button type="button" className="va-scene-next" aria-label="Scroll past the introduction" onClick={()=>{const el=scene.current;if(el)window.scrollTo({top:window.scrollY+el.getBoundingClientRect().bottom+24,behavior:reduced?'auto':'smooth'});}}><ArrowDown size={20}/></button>}</section>;
};

// The canonical scope selector replaces standalone category links.
export const Subsections=()=> <TownSectionTabs/>;
export const AtlasFooterLinks=({prefix='footer-index'})=><section className="atlas-footer-index"><div className="atlas-footer-index-heading"><h2 data-testid={prefix+'-heading'}>Your next stop</h2></div><div className="atlas-footer-columns">{navigationGroups.slice(1).map(([title,paths])=><nav key={title} aria-label={'Footer '+title}><span className="footer-area-title">{title}</span>{paths.map(path=><Link key={path} to={path} data-testid={prefix+'-'+tid(path.slice(1))}>{navigationTitle(path,sectionById)}</Link>)}</nav>)}</div></section>;
export const CompactFooter = ({hideLegal=false}) => <footer data-testid="portal-footer"><AtlasFooterLinks/><div className="va-footer-signoff"><span aria-hidden="true">LEONIDA / FIELD GUIDE</span><strong aria-hidden="true">VICE<span> ATLAS.</span></strong><button type="button" className="va-footer-up" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}><ArrowUpRight size={24}/></button></div><div className="portal-footer"><Link to="/" data-testid="portal-footer-home">VICE ATLAS</Link>{!hideLegal&&<p data-testid="portal-footer-disclaimer">Independent GTA VI field guide.<br/>Not affiliated with the game’s publisher.</p>}<div><Link to="/media?view=overview&scope=experience" data-testid="portal-footer-experience">The experience</Link><Link to="/about" data-testid="portal-footer-about">About & credits</Link></div></div></footer>;
