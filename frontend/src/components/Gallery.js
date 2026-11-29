import { useState } from 'react';
import { ArrowUpRight, Expand } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gallery } from '../data/catalog';
import { Filters, Logo, Reveal, SectionHeading } from './AtlasUI';
import { AtlasFooterLinks } from './portal/PortalLayout';
import './PhotoArchive.css';

export const Gallery = ({ open }) => {
  const [filter, setFilter] = useState('All frames');
  const items = filter === 'All frames' ? gallery : gallery.filter(item => item.category === filter);
  return <section id="gallery" className="section gallery-section" data-testid="gallery-section">
    <SectionHeading number="04" eyebrow="THE PHOTO ARCHIVE" title="Official screenshots." description="Paradise, caught in the act. Open a shot for the full image and source." id="gallery"/>
    <div className="filter-row"><Filters options={['All frames', 'The city', 'The people', 'The wilds']} value={filter} setValue={setFilter} prefix="gallery"/><span className="result-label" data-testid="gallery-result-count">{String(items.length).padStart(2, '0')} FRAMES</span></div>
    <div className="gallery-grid photo-archive-grid" data-testid="photo-archive-grid" style={{display:"grid",gridTemplateColumns:"repeat(var(--photo-columns, 2), minmax(0, 1fr))",gridAutoFlow:"row",gridTemplateRows:"none",gap:"10px"}}>{items.map(item => <div data-card="media" data-card-action className="gallery-card photo-archive-card" key={item.id} style={{gridColumn:"auto",gridRow:"auto",minWidth:0,width:"100%",height:"auto",aspectRatio:"4 / 3"}}><button data-testid={`gallery-open-${item.id}`} aria-label={`View ${item.title}`} onClick={() => open({ type: 'image', item })}><img src={item.image} alt={item.title} loading="lazy" decoding="async"/><span className="gallery-overlay"><span><small data-testid={`gallery-number-${item.id}`}>FRAME {String(gallery.indexOf(item) + 1).padStart(2, '0')}</small><strong data-testid={`gallery-title-${item.id}`}>{item.title}</strong></span><span className="gallery-expand" aria-hidden="true"><Expand size={19}/></span></span></button></div>)}</div>
    <div className="section-footnote" data-testid="gallery-credit"><Link to="/screenshots">Browse all screenshots <ArrowUpRight size={14}/></Link><span>All images © Rockstar Games</span></div>
  </section>;
};

export const Footer = ({ open }) => <footer data-testid="site-footer">
  <AtlasFooterLinks prefix="home-footer-index"/>
  <div className="footer-callout"><div className="footer-callout-top"><span className="eyebrow" data-testid="footer-tagline">FIELD NOTES / LEONIDA</span></div><div className="footer-headline-row"><Reveal><h2 className="display" data-testid="footer-heading">VICE<br/><span>ATLAS.</span></h2></Reveal><a href="#home" className="back-to-top" aria-label="Back to top" data-testid="back-to-top"><ArrowUpRight strokeWidth={1}/><span>BACK TO TOP</span></a></div><div className="footer-callout-bottom"><p data-testid="footer-description">The people, the roads and the world of GTA VI.</p><span className="footer-stamp" aria-hidden="true">VI<br/><small>ATLAS</small></span></div></div>
  <div className="footer-bar"><Logo footer/><p data-testid="footer-disclaimer">An independent field guide to Grand Theft Auto VI.<br/>Not affiliated with Rockstar Games or Take-Two Interactive.</p><div className="footer-links"><button data-testid="about-project" onClick={() => open({ type: 'about' })}>Behind the atlas</button><a href="https://www.rockstargames.com/VI" target="_blank" rel="noreferrer" data-testid="official-site-link">Official GTA VI <ArrowUpRight size={13}/></a></div><span className="footer-copyright" data-testid="footer-copyright">VICE ATLAS © 2026</span></div>
</footer>;