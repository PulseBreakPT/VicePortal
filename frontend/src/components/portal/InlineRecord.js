import {useEffect,useRef,useState} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {SaveButton} from '../AtlasUI';
import {inlineAnchor,inlinePath} from '../../data/inlineCatalogue.mjs';
import {hideSpoiler} from '../../data/creatorRecords';
import './InlineRecord.css';

const display=value=>value!==null&&typeof value==='object'?JSON.stringify(value,null,2):String(value??'');
const values=value=>Array.isArray(value)?value:typeof value==='string'&&value?[value]:[];
const validLink=url=>typeof url==='string'&&/^https?:\/\//i.test(url);
export function InlineRecordBody({item,atlas}){
 const [failed,setFailed]=useState(false);
 const [fallback,setFallback]=useState(false);
 if(hideSpoiler(item,atlas.spoilers)||item.spoiler&&!atlas.spoilers)return <p>Story-sensitive details are hidden. <button type="button" className="portal-button" onClick={()=>atlas.setSpoilers(true)}>Show spoilers</button></p>;
 const texts=[...new Set([item.description,...values(item.paragraphs),...values(item.details)].filter(Boolean))];
 const sources=[{url:item.source,label:'Data source'},...(item.relatedSources||[])].filter(s=>validLink(s.url));
 const links=[...new Map(sources.map(s=>[s.url,s])).values()];
 return <div className="inline-record-body">
 {item.image&&!item.placeholderImage&&!failed&&<figure><img src={fallback?item.imageFallback:item.image} alt={item.title} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>{if(item.imageFallback&&!fallback)setFallback(true);else setFailed(true);}}/><figcaption>{fallback?'Fallback image':'Image reference'}</figcaption></figure>}
 {texts.map((v,i)=><p key={i}>{display(v)}</p>)}
 {Object.keys(item.attributes||{}).length>0&&<dl>{Object.entries(item.attributes).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{display(v)}</dd></div>)}</dl>}
 {item.contextImage&&typeof item.contextImage==='string'&&<figure><img src={item.contextImage} alt="Contextual reference" loading="lazy" referrerPolicy="no-referrer"/><figcaption>Contextual image · not an individual portrait</figcaption></figure>}
 {(links.length>0||item.dataCredit||item.imageSource||item.verifiedOn)&&<details className="record-provenance"><summary>References & licensing</summary>{item.dataCredit&&<p>Data: {item.dataCredit}</p>}{item.imageSource&&<p>Image: {item.imageSource}</p>}{item.verifiedOn&&<p>Sources checked: {item.verifiedOn}</p>}{links.length>0&&<ul className="inline-sources">{links.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label||s.url}</a></li>)}</ul>}</details>}
 <div className="inline-actions"><SaveButton item={item} saved={atlas.saved} toggleSave={atlas.toggleSave} text compact prefix="inline-save"/><Link to={inlinePath(item)||item.path}>Permalink</Link></div>
 </div>;
}
export function InlineRecord({item,atlas,prefix='catalog',label}){
 const {hash}=useLocation();const ref=useRef(null);const anchor=inlineAnchor(item.id);const [opened,setOpened]=useState(false);
 useEffect(()=>{if(hash==='#'+anchor&&ref.current){ref.current.open=true;setOpened(true);ref.current.scrollIntoView?.({block:'start'});}},[hash,anchor]);
 const locked=item.spoiler&&!atlas.spoilers;
 return <details ref={ref} onToggle={e=>setOpened(e.currentTarget.open)} id={anchor} className="inline-record" data-testid={prefix+'-inline-'+item.id}><summary><span><strong>{label||(locked?'Hidden entry':item.title)}</strong><small>{locked?'Spoiler-protected':item.category||item.kind} · {item.status}</small></span><span aria-hidden="true" className="inline-chevron">+</span></summary>{opened&&<InlineRecordBody item={item} atlas={atlas}/>}</details>;
}
