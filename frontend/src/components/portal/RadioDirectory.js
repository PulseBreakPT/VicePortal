import {useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import {Radio,Search,ArrowUpRight,Music2,ChevronDown} from 'lucide-react';
import {entries} from '../../data/portal';
import {image} from '../../data/catalog';
import {visibleItems} from './catalogueModel.mjs';
import {radioRows,radioGroups,genres,radioSource,radioKey,aliases,stationTracks,localRecord} from './radioDirectory.mjs';
import './RadioDirectory.css';
const StationLogo=({row})=>row.logo?<img className="radio-logo" src={image('radio-'+row.logo)} alt={row.title+' logo'} loading="lazy" decoding="async"/>:<span className="radio-logo radio-logo-text" aria-hidden="true"><Radio size={23}/><b>{row.title}</b></span>;
export default function RadioDirectory({items,atlas}){
 const [genre,setGenre]=useState('all');const [query,setQuery]=useState('');
 const visible=useMemo(()=>visibleItems(items,atlas.spoilers),[items,atlas.spoilers]);
 const records=useMemo(()=>visibleItems(entries,atlas.spoilers),[atlas.spoilers]);
 const keys=new Set(radioRows.flatMap(aliases));
 const extra=visible.filter(e=>!keys.has(radioKey(e.title))&&e.kind!=='Song');
 const day=Math.floor(Date.now()/86400000);
 const station=radioRows.filter(r=>r.group==='stations')[day%20];
 const match=r=>(genre==='all'||r.genreId===genre)&&[r.title,r.genre,r.host].filter(Boolean).join(' ').toLowerCase().includes(query.trim().toLowerCase());
 const groups=radioGroups.map(([id,title])=>({id,title,rows:radioRows.filter(r=>r.group===id&&match(r))})).filter(g=>g.rows.length);
 const filteredExtra=genre==='all'?extra.filter(e=>e.title.toLowerCase().includes(query.trim().toLowerCase())):[];
 return <section className="radio-directory" data-testid="radio-directory">
 <header className="radio-directory-heading"><h1 data-testid="page-title">GTA VI Radio</h1><p><strong>20</strong> stations <span>·</span> <strong>907</strong> songs <span>·</span> <strong>5</strong> podcasts</p><p className="radio-credit">Coverage reported by GTA Town · community reference</p></header>
 <section className="radio-daily"><StationLogo row={station}/><div><span>Station of the day</span><h2>{station.title}</h2><p>{station.genre}</p></div><a href="#radio-stations">Explore stations <ArrowUpRight size={18}/></a></section>
 <label className="radio-search"><Search size={20}/><input aria-label="Search radio" placeholder="Find a station, genre or host" value={query} onChange={e=>setQuery(e.target.value)}/></label>
 <div className="radio-genres" role="group" aria-label="Radio genres">{genres.map(([id,title])=><button type="button" key={id} aria-pressed={genre===id} onClick={()=>setGenre(id)} data-testid={'radio-genre-'+id}>{title}</button>)}</div>
 {groups.map(g=><section className="radio-block" id={'radio-'+g.id} key={g.id}><h2>{g.title} <span>{g.rows.length}</span></h2><div className="radio-directory-grid">{g.rows.map(row=>{
 const item=localRecord(row,visible)||localRecord(row,records);const tracks=stationTracks(row,records);
 return <article className="radio-tile" key={row.title} data-testid="radio-directory-entry"><div className="radio-tile-top"><StationLogo row={row}/><div><h3>{item?<Link to={item.path}>{row.title}</Link>:row.title}</h3><p>{row.genre}{row.reportedSongs!==null?' · '+row.reportedSongs+' songs':''}</p>{row.host&&<p className="radio-host">{row.host}</p>}</div>{item&&<Link className="radio-open" aria-label={'Open '+row.title} to={item.path}><ArrowUpRight size={18}/></Link>}</div>
 <details className="radio-tracks"><summary><Music2 size={16}/> {tracks.length?'Tracklist · '+tracks.length+' indexed':'Tracklist and source'} <ChevronDown size={16}/></summary>{tracks.length?<ol>{tracks.map(track=><li key={track.id}><Link to={track.path}>{track.title}</Link><span>{track.attributes?.['Recording artist']||track.attributes?.Artist}</span></li>)}</ol>:<p>No matching tracks in the local archive yet.</p>}<a href={radioSource} target="_blank" rel="noreferrer">GTA Town radio reference <ArrowUpRight size={14}/></a></details></article>;
 })}</div></section>)}
 {filteredExtra.length>0&&<section className="radio-block"><h2>Additional archive entries <span>{filteredExtra.length}</span></h2><div className="radio-directory-grid">{filteredExtra.map(e=><article className="radio-tile radio-extra" key={e.id}><Radio size={24}/><div><Link to={e.path}>{e.title}</Link><p>{e.category||e.kind}</p></div></article>)}</div></section>}
 {!groups.length&&!filteredExtra.length&&<p>No radio entries match your search.</p>}
 <footer className="radio-directory-footer">Directory metadata: <a href={radioSource} target="_blank" rel="noreferrer">GTA Town</a>. Tracklists reflect available local records and may be incomplete. No audio streams are hosted here.</footer>
 </section>;
}
