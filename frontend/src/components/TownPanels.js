import {sectionById} from '../data/sections';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DialogDescription, DialogTitle } from './ui/dialog';
import { pauseItems } from './Hero';
import { RegionExplorer } from './RegionExplorer';
import { image } from '../data/catalog';

export const MapPanel = ({ open }) => <div className="map-panel"><div className="map-panel-heading"><DialogTitle data-testid="map-title">Regions of Leonida</DialogTitle><DialogDescription data-testid="map-description">Select a region to view its profile.</DialogDescription></div><RegionExplorer onExplore={item=>open({type:'detail',item})}/></div>;

export const MenuPanel = ({ open, setModal, saved }) => {
  const [selected, setSelected] = useState(pauseItems[0]);
  return <div className="town-menu-panel"><div className="town-menu-art"><img src={sectionById[selected.id]?.image||image(selected.preview)} alt=""/><div><span>VICE ATLAS</span><strong>{selected.title}</strong><p>Your independent guide to GTA VI.</p></div></div><div className="town-menu-links"><DialogTitle data-testid="menu-title">VICE ATLAS <span>MENU</span></DialogTitle><DialogDescription className="sr-only">Explore your Grand Theft Auto VI companion.</DialogDescription><button className="town-menu-experience" data-testid="menu-experience" onClick={() => { setModal(null); window.setTimeout(() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }), 200); }}><span>VI</span><strong>The Experience</strong><ArrowUpRight size={23}/></button>{pauseItems.map((item, i) => <button data-testid={`menu-${item.id}`} onMouseEnter={() => setSelected(item)} onFocus={() => setSelected(item)} key={item.id} onClick={() => { if (item.anchor) { setModal(null); window.setTimeout(() => document.getElementById(item.anchor)?.scrollIntoView({ behavior: 'smooth' }), 200); } else open({ type: item.action }); }}><span>0{i + 1}</span><strong>{item.title}</strong><ArrowUpRight size={25}/></button>)}<div className="town-menu-bottom"><button data-testid="menu-gallery" onClick={() => { setModal(null); window.setTimeout(() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' }), 200); }}>Gallery <ArrowUpRight size={14}/></button><button data-testid="menu-about" onClick={() => open({ type: 'about' })}>About Vice Atlas <ArrowUpRight size={14}/></button><span data-testid="menu-saved-count">{saved.length} entries bookmarked on this device</span></div></div></div>;
};