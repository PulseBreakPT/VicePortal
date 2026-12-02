import {EditorialState} from './EditorialState';
import {useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import {Radio,Search,ArrowUpRight,Music2,ChevronDown} from 'lucide-react';
import {entries} from '../../data/portal';
import {image} from '../../data/catalog';
import {visibleItems} from './catalogueModel.mjs';
import {radioRows,radioGroups,genres,radioSource,radioKey,aliases,stationTracks,localRecord,radioPath,radioReference,officialArtwork,officialMusic,officialCredits,radioTrackSource,radioVoice,hasSupplement} from './radioDirectory.mjs';
import './RadioDirectory.css';
const TrackLink=({track})=>track.path?<Link to={track.path}>{track.title}</Link>:<a href={track.externalSource} target="_blank" rel="noreferrer">{track.title}</a>;
export const StationLogo=({row})=>{const [failed,setFailed]=useState(false);const src=row.logo?image('radio-'+row.logo):officialArtwork(row);return src&&!failed?<img className="radio-logo" src={src} alt={row.title+' artwork'} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>:<span className="radio-logo radio-logo-text" data-logo-status="unavailable" aria-label="Artwork not available"><Radio size={23}/><b>{row.title}</b></span>;};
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
 <header className="radio-directory-heading"><h1 data-testid="page-title">GTA VI Radio</h1><p><strong>20</strong> stations <span>·</span> <strong>907</strong> songs <span>·</span> <strong>5</strong> podcasts</p></header>
 <section className="radio-daily"><StationLogo row={station}/><div><span>Station of the day</span><h2>{station.title}</h2><p>{station.genre}</p></div><a href="#radio-stations">Explore stations <ArrowUpRight size={18}/></a></section>
 <label className="radio-search"><Search size={20}/><input aria-label="Search radio" placeholder="Find a station, genre or host" value={query} onChange={e=>setQuery(e.target.value)}/></label>
 <div className="radio-genres" role="group" aria-label="Radio genres">{genres.map(([id,title])=><button type="button" key={id} aria-pressed={genre===id} onClick={()=>setGenre(id)} data-testid={'radio-genre-'+id}>{title}</button>)}</div>
 {groups.map(g=><section className="radio-block" id={'radio-'+g.id} key={g.id}><h2>{g.title} <span>{g.rows.length}</span></h2><div className="radio-directory-grid">{g.rows.map(row=>{
 const tracks=stationTracks(row,records);
 return <article className="radio-tile" key={row.title} data-testid="radio-directory-entry"><div className="radio-tile-top"><StationLogo row={row}/><div><h3><Link to={radioPath(row)}>{row.title}</Link></h3><p>{row.genre}{row.reportedSongs!==null?' · '+row.reportedSongs+' songs':''}</p>{row.host&&<p className="radio-host">{row.host}</p>}</div><Link className="radio-open" aria-label={'Open '+row.title} to={radioPath(row)}><ArrowUpRight size={18}/></Link></div>
 <details className="radio-tracks"><summary><Music2 size={16}/> {tracks.length?'Tracklist · '+tracks.length+' '+(hasSupplement(row)?'source-listed':'indexed'):'Tracklist and source'} <ChevronDown size={16}/></summary>{tracks.length?<ol>{tracks.map(track=><li key={track.id}><TrackLink track={track}/><span>{track.attributes?.['Recording artist']||track.attributes?.Artist}</span></li>)}</ol>:<EditorialState compact kind="radio" title="Tracklist not indexed" description="No matching tracks in the local archive yet."/>}<a href={radioReference(row)} target="_blank" rel="noreferrer">GTA Town radio reference <ArrowUpRight size={14}/></a></details></article>;
 })}</div></section>)}
 {filteredExtra.length>0&&<section className="radio-block"><h2>Additional archive entries <span>{filteredExtra.length}</span></h2><div className="radio-directory-grid">{filteredExtra.map(e=><article className="radio-tile radio-extra" key={e.id}><Radio size={24}/><div><Link to={e.path}>{e.title}</Link><p>{e.category||e.kind}</p></div></article>)}</div></section>}
 {!groups.length&&!filteredExtra.length&&<EditorialState kind="radio" title="No radio entries found" description="Try another station, host or genre."><button className="portal-button" type="button" onClick={()=>{setQuery('');setGenre('all');}}>Reset filters</button></EditorialState>}
 <footer className="radio-directory-footer"><details><summary>References & licensing</summary>Directory metadata: <a href={radioSource} target="_blank" rel="noreferrer">GTA Town</a>. Tracklists reflect the cited public reference or licensed local records and may differ. No audio streams are hosted here.</details></footer>
 </section>;
}

export function RadioStationDetail({row,atlas}){
 const records=useMemo(()=>visibleItems(entries,atlas.spoilers),[atlas.spoilers]);
 const tracks=useMemo(()=>stationTracks(row,records),[row,records]);
 const [search,setSearch]=useState('');
 const [showAll,setShowAll]=useState(false);
 const filtered=tracks.filter(track=>[track.title,track.attributes?.['Recording artist'],track.attributes?.Artist].filter(Boolean).join(' ').toLowerCase().includes(search.trim().toLowerCase()));
 const original=localRecord(row,records);
 return <section className="radio-directory radio-detail" data-detail-template="radio" data-testid="radio-station-detail">
 <Link className="radio-back" to="/radio">← All radio stations</Link>
 <header className="radio-detail-heading"><StationLogo row={row}/><div><h1 data-testid="detail-title">{row.title}</h1><p>{row.genre}</p>{row.host&&<p><strong>Host:</strong> {row.host}</p>}{radioVoice(row)&&<p><strong>Voice credits:</strong> {radioVoice(row)}</p>}</div></header>
 <div className="radio-detail-coverage"><p><strong data-testid="radio-local-tracks">{tracks.length}</strong> {hasSupplement(row)?'source-listed recordings':'recordings in the local archive'}</p>{row.reportedSongs!==null&&<p><strong>{row.reportedSongs}</strong> tracks reported in community listings</p>}<p>{hasSupplement(row)?'Public reference tracklist. The Album covers the standard edition; the Original Score covers the five listed vocal tracks, not the full 30-track release.':'Sources may differ in track selection and naming. Local listings are not a verified broadcast schedule.'}</p></div>
 <section className="radio-track-module" aria-labelledby="radio-track-heading" data-testid="station-track-module"><header className="radio-track-module-heading"><h2 id="radio-track-heading"><Music2 aria-hidden="true" size={20}/> Tracklist</h2>{tracks.length>0&&<span role="status">{filtered.length} {filtered.length===1?'recording':'recordings'}</span>}</header><label className="radio-search"><Search size={20}/><input aria-label="Search tracks" placeholder="Find a song or artist" value={search} onChange={e=>setSearch(e.target.value)}/></label>
 {filtered.length?<ol className="radio-detail-tracks">{filtered.map((track,index)=><li key={track.id} hidden={!showAll&&!search.trim()&&index>=6}><span aria-hidden="true">{String(index+1).padStart(2,'0')}</span><div><TrackLink track={track}/><p>{track.attributes?.['Recording artist']||track.attributes?.Artist||'Artist not documented'}</p></div><ArrowUpRight size={16}/></li>)}</ol>:<EditorialState kind="radio" title={tracks.length?'No tracks match your search.':'Tracklist not documented'} description={tracks.length?'Try another song title or artist.':'Talk shows and podcasts are not music stations; consult the linked references for programme information.'}/>} {filtered.length>6&&!search.trim()&&<button type="button" className="rs-track-expand" aria-expanded={showAll} onClick={()=>setShowAll(v=>!v)}>{showAll?'Show fewer tracks':`See all ${filtered.length} tracks`} <ChevronDown size={16}/></button>}</section>
 <footer className="radio-directory-footer radio-detail-sources"><details><summary>References & licensing</summary><a href={radioReference(row)} target="_blank" rel="noreferrer">Data: GTA Town</a><a href={officialMusic} target="_blank" rel="noreferrer">Rockstar Games — official music page</a><a href={officialCredits} target="_blank" rel="noreferrer">Rockstar Games — official credits</a><a href={radioTrackSource} target="_blank" rel="noreferrer">Local track metadata — NotHGM and contributors (MIT)</a>{original&&<Link to={original.path}>Original archive record</Link>}<p>Artwork, where available, belongs to its respective rights holders. No audio is hosted here.</p></details></footer>
 </section>;
}
