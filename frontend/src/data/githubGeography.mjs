// Compare the two source map coordinate grids, never actual game/world coordinates.
const norm=v=>String(v??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
const add=(m,k,v)=>{if(!k)return;if(!m.has(k))m.set(k,[]);m.get(k).push(v);};
const finite=v=>typeof v==='number'&&Number.isFinite(v);
const coords=r=>[r.attributes?.['Open map X'],r.attributes?.['Open map Y']];
const dist=(r,t)=>Math.hypot(coords(r)[0]*64-t.map_x,coords(r)[1]*64-t.map_y);
const unique=v=>[...new Set(v)];
const url=v=>String(v??'').replace(/\/$/,'');
const crossKind={
 safe:['Safe'],hoop:['Basketball hoop'],bridge:['Under the bridge'],weapon:['Weapon pickup','Unique weapon'],
 smash:["Smash 'n' Grab"],bank:['Bank job'],payday:['Payday loan store'],other:['Easter egg'],meditation:['Meditation spot'],
 basejump:['Base jump'],stunt:['Stunt jump'],knife:['Knife flight'],towatm:['Tow ATM'],race:['Race']
};
export function buildGeographicCrosswalk(entries,data,creator){
 const raw=[],byName=new Map(),sourceNames=new Map(),entryByURL=new Map(),bySourceId=new Map(),byEntry=new Map();
 for(const dataset of ['locations','collectibles'])for(const r of creator?.datasets?.[dataset]?.rows||[]){
  if(!finite(r.map_x)||!finite(r.map_y)||!r.url?.startsWith('https://gtatown.com/locations/')||!norm(r.name))continue;
  const row={...r,kind:dataset==='locations'?'Location':'Collectible'};raw.push(row);add(byName,norm(r.name),row);
 }
 entries.forEach((e,i)=>{if(!['Location','Collectible'].includes(e.kind))return;for(const u of unique([e.source,...(e.relatedSources||[]).map(r=>r.url)]))if(String(u).startsWith('https://gtatown.com/locations/'))add(entryByURL,url(u),i);});
 const rows=[...(data.locations||[]),...(data.places||[])].filter(r=>!r.spoiler&&!r.alias&&coords(r).every(finite)&&norm(r.title));
 for(const r of rows)add(sourceNames,norm(r.title),r);
 const anchors=rows.filter(r=>sourceNames.get(norm(r.title))?.length===1&&byName.get(norm(r.title))?.length===1).map(r=>dist(r,byName.get(norm(r.title))[0]));
 const inliers=anchors.filter(d=>d<=8).length;
 const calibration={anchors:anchors.length,inliers,scale:64,tolerance:8,enabled:anchors.length>=100&&inliers/anchors.length>=0.75};
 if(!calibration.enabled)return {bySourceId,byEntry,calibration};
 for(const r of rows){
  const candidates=(byName.get(norm(r.title))||[]).filter(t=>dist(r,t)<=8&&(t.kind===r.kind||(r.kind==='Location'&&t.kind==='Collectible'&&(crossKind[r.attributes['Map category']]||[]).some(x=>norm(x)===norm(t.type)))));
  if(candidates.length!==1)continue;
  const t=candidates[0],matches=unique(entryByURL.get(url(t.url))||[]).filter(i=>entries[i].kind===t.kind);
  if(matches.length!==1)continue;
  const i=matches[0];add(byEntry,i,{sourceId:r.id,index:i,url:t.url,distance:dist(r,t)});
 }
 for(const [i,matches] of byEntry)if(matches.length===1)bySourceId.set(matches[0].sourceId,matches[0]);
 return {bySourceId,byEntry,calibration};
}
