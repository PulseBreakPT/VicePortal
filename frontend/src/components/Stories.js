import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { articles, characters, image } from '../data/catalog';
import { Reveal, SaveButton, SectionHeading } from './AtlasUI';
import { HomeCarousel } from './HomeCarousel';
import { entryThemeStyle } from '../data/locationThemes';

export const Characters = ({ open, saved, toggleSave }) => <section id="characters" className="characters-section" data-testid="characters-section">
  <div className="characters-backdrop"><img src={image('jason_and_lucia_01')} alt="" loading="lazy"/></div>
  <div className="characters-inner">
    <Reveal className="characters-intro"><span className="eyebrow" data-testid="characters-eyebrow"><span className="section-index">02</span> PROTAGONISTS</span><h2 className="display" data-testid="characters-heading">THE<br/><span className="soft-pink">LEADS.</span></h2><p data-testid="characters-description">Everybody wants something. Meet the leads through Rockstar’s official introductions.</p><Link className="text-link" to="/characters" data-testid="characters-all">Browse all characters <ArrowUpRight size={12}/></Link><div className="duo-note" data-testid="characters-note"><span className="duo-line"/>GRAND THEFT AUTO VI<br/><small>Their backstories stay under wraps until you enable spoilers.</small></div></Reveal>
    <div className="character-cards">{characters.map((item, i) => <Reveal data-card="feature" data-card-action className={`character-card character-${i} character-showcase-theme`} data-entry-theme={item.id} style={entryThemeStyle(item)} key={item.id} delay={i * .12}>
      <img src={item.image} alt={`${item.title} in Grand Theft Auto VI`} loading="lazy"/><div className="card-scrim"/>
      <button className="card-click-target" data-testid={`character-open-${item.id}`} aria-label={`Read ${item.title}'s story`} onClick={() => open({ type: 'detail', item })}/>
      <div className="character-card-top"><SaveButton prefix="character-save" item={item} saved={saved} toggleSave={toggleSave}/></div>
      <div className="character-card-copy"><span className="character-firstname display" data-testid={`character-name-${item.id}`}>{item.title.split(' ')[0]}<span>{item.title.split(' ')[1]}</span></span><span className="character-read">MEET THE CAST <ArrowUpRight size={17}/></span></div>
    </Reveal>)}</div>
  </div>
</section>;

export const Wire = ({ open, saved, toggleSave }) => <section id="wire" className="section wire-section" data-testid="wire-section">
  <SectionHeading number="03" eyebrow="THE VICE WIRE" title="Features" description="Word gets around. Our take on the footage, frames and places Rockstar has revealed." id="wire"/>
  <div className="wire-label-row"><span className="eyebrow" data-testid="wire-curated-label">FAN EDITORIAL</span><button className="text-link" data-testid="wire-all-stories" onClick={() => open({ type: 'stories' })}>Read the wire <ArrowRight size={16}/></button></div>
  <HomeCarousel className="article-grid" id="features" label="features">{articles.map((item, i) => <Reveal data-card="news" data-card-action className="article-card" delay={i * .1} key={item.id}>
    <div className="article-photo"><img src={item.image} alt={item.subtitle} loading="lazy"/><button className="card-click-target" data-testid={`article-image-open-${item.id}`} aria-label={`Read ${item.title}`} onClick={() => open({ type: 'detail', item })}/><span className="article-category" data-testid={`article-category-${item.id}`}>{item.category}</span><SaveButton prefix="article-save" item={item} saved={saved} toggleSave={toggleSave}/></div>
    <div className="article-meta" data-testid={`article-meta-${item.id}`}><span>{item.readTime}</span></div><button className="article-title" data-testid={`article-open-${item.id}`} onClick={() => open({ type: 'detail', item })}><h3>{item.title}</h3><ArrowUpRight size={22}/></button><p data-testid={`article-subtitle-${item.id}`}>{item.subtitle}</p>
  </Reveal>)}</HomeCarousel>
</section>;
