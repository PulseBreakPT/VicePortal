import {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight, MapPin, ChevronDown} from 'lucide-react';

export function DossierConnections({connections}){
 const [expanded,setExpanded]=useState(false);
 if(!connections.length)return null;
 const shown=expanded?connections:connections.slice(0,8);
 return <section id="record-cross-references" className="entity-connections" aria-labelledby="entity-connections-title">
  <div className="entity-panel-heading"><div><span className="portal-kicker">Explore the archive</span><h2 id="entity-connections-title">Connected catalogue</h2></div><span className="entity-count">{connections.length} linked records</span></div>
  <div className="entity-link-grid">{shown.map(e=><Link className="entity-link" key={e.id} to={e.path}><span><small>{e.label} · {e.kind}</small><strong>{e.title}</strong></span><ArrowUpRight size={17} aria-hidden="true"/></Link>)}</div>
  {connections.length>8&&<button type="button" className="entity-more" aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)}>{expanded?'Show fewer records':`Show all ${connections.length} records`}<ChevronDown size={16}/></button>}
 </section>;
}
export function DossierMapAction({url}){
 return url?<a className="entity-map-action" href={url} target="_blank" rel="noreferrer"><MapPin size={20} aria-hidden="true"/><span><strong>View documented map locations</strong><small>Open the credited GTA Town map</small></span><ArrowUpRight size={17} aria-hidden="true"/></a>:null;
}
