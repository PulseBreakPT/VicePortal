import {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight, MapPin, ChevronDown} from 'lucide-react';

export function DossierConnections({connections,template}){
 const [expanded,setExpanded]=useState(false);
 if(!connections.length)return null;
 const shown=expanded?connections:connections.slice(0,8);
 return <section id="record-cross-references" className="entity-connections" aria-labelledby="entity-connections-title">
  <div className="entity-panel-heading"><div><span className="portal-kicker">Explore the archive</span><h2 id="entity-connections-title">{['character','faction'].includes(template)?'Connections & appearances':'Connected catalogue'}</h2></div><span className="entity-count">{connections.length} linked records</span></div>
  <div className="entity-link-grid">{shown.map(e=>{const Tag=e.kind==='Mission'?'div':Link;return <Tag className="entity-link" key={e.id} {...(e.kind!=='Mission'?{to:e.path}:{})}>{e.image&&<img className="fieldguide-connection-image" src={e.image} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={event=>{event.currentTarget.hidden=true;}}/>}<span><small>{e.label} · {e.kind}</small><strong>{e.title}</strong></span>{e.kind!=='Mission'&&<ArrowUpRight size={17} aria-hidden="true"/>}</Tag>;})}</div>
  {connections.length>8&&<button type="button" className="entity-more" aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)}>{expanded?'Show fewer records':`Show all ${connections.length} records`}<ChevronDown size={16}/></button>}
 </section>;
}
export function DossierMapAction({map}){
 if(!map)return null;
 const precise=map.scope==='record';
 return <a className="entity-map-action" data-testid="detail-map-reference" data-map-scope={map.scope} href={map.url} target="_blank" rel="noreferrer"><MapPin size={22} aria-hidden="true"/><span><strong>{precise?'View documented map locations':'Browse the property map'}</strong><small>{map.provider} · {precise?'Documented marker':'Category map, not an individual pin'}</small></span><ArrowUpRight size={17} aria-hidden="true"/></a>;
}
