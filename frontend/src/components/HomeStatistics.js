import { useState } from 'react';
import { BarChart3, CheckCircle2, ChevronDown } from 'lucide-react';
import { NeonCipher } from './NeonCipher';
import { headlineStatistics,statisticsGroups,statisticsSources,statisticsChecked,formatStatistic,allStatistics } from '../data/gameStatistics.mjs';
import './HomeStatistics.css';

const statusText={documented:'Documented in-game count',catalogue:'Catalogue count; game total may vary',estimated:'Estimate; sources differ'};
const Status=({status})=><span className={'stats-status stats-status-'+status} title={statusText[status]} aria-label={statusText[status]}>{status==='documented'?<CheckCircle2 size={15} aria-hidden="true"/>:status==='catalogue'?'~':'≈'}</span>;
const StatRows=({rows})=><dl className="stats-rows">{rows.map(row=><div key={row.id} data-stat-id={row.id} data-stat-status={row.status} className="stats-row" title={row.scope}><dt>{row.label}</dt><dd><NeonCipher value={formatStatistic(row.count)} variant="number"/><Status status={row.status}/></dd></div>)}</dl>;
export function HomeStatistics(){
 const [expanded,setExpanded]=useState(false);
 const [sources,setSources]=useState(false);
 return <section className="home-statistics-section" aria-labelledby="statistics-title" data-testid="home-statistics-section">
  <article className="home-statistics-card" data-testid="home-statistics-card">
   <header className="stats-header"><BarChart3 size={23} aria-hidden="true"/><div><h2 id="statistics-title">GTA VI in numbers</h2><p>Documented counts, catalogue figures and estimates.</p></div></header>
   <div className="stats-legend" aria-label="Count confidence"><span><Status status="documented"/> In-game / verified list</span><span><Status status="catalogue"/> Catalogue</span><span><Status status="estimated"/> Estimate</span></div>
   <StatRows rows={headlineStatistics}/>
   <div className="stats-footer"><h3>STATISTICS</h3><p>Explore GTA VI by the numbers.</p><button type="button" className="stats-toggle" data-testid="statistics-expand" aria-expanded={expanded} aria-controls="statistics-details" onClick={()=>setExpanded(v=>!v)}><span>{expanded?'Show less':'View all '+allStatistics.length+' statistics'}</span><ChevronDown size={18} aria-hidden="true"/></button></div>
   <div id="statistics-details" hidden={!expanded}>
    {expanded&&<div className="stats-groups">{statisticsGroups.map((group,i)=><details key={group.title} name="home-statistics-groups" data-testid={'statistics-group-'+i}><summary>{group.title}<small>{group.rows.length}</small><ChevronDown size={17} aria-hidden="true"/></summary><StatRows rows={group.rows}/></details>)}</div>}
   </div>
   <div className="stats-source-panel"><button type="button" className="stats-source-toggle" aria-expanded={sources} aria-controls="statistics-sources" onClick={()=>setSources(v=>!v)} data-testid="statistics-source-toggle">Sources · {statisticsChecked}<ChevronDown size={14} aria-hidden="true"/></button><div id="statistics-sources" hidden={!sources}>{sources&&<><p>Counts refer to the named lists, not independent Rockstar totals. Categories may overlap. No grand total is calculated.</p><ul>{Object.entries(statisticsSources).map(([id,source])=><li key={id}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a></li>)}</ul><dl className="stats-provenance">{allStatistics.map(row=><div key={row.id}><dt>{row.label}</dt><dd>{statisticsSources[row.source].title} · {row.scope}</dd></div>)}</dl></>}</div></div>
  </article>
 </section>;
}
