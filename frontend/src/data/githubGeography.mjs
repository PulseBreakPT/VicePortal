// Compare the two source map coordinate grids, never actual game/world coordinates.
const norm=v=>String(v??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
const add=(m,k,v)=>{if(k===null||k===undefined||k==='')return;if(!m.has(k))m.set(k,[]);m.get(k).push(v);};
const finite=v=>typeof v==='number'&&Number.isFinite(v);
const coords=r=>[r.attributes?.['Open map X'],r.attributes?.['Open map Y']];
const dist=(r,t)=>Math.hypot(coords(r)[0]*64-t.map_x,coords(r)[1]*64-t.map_y);
const unique=v=>[...new Set(v)];
const url=v=>String(v??'').replace(/\/$/,'');
// The licensed sources name the same dancer card collections differently.
function cardIdentity(title){
 const match=String(title||'').match(/^(Nine1Nine|Jack of Hearts|Delights)(?: Dancers)? card(?: #\d+)?:\s*(.+\([^)]+\))$/i);
 return match?norm(match[1])+'|'+norm(match[2]):'';
}
// Category-specific aliases strip only the documented presentation prefix or ordinal.
const activityTypes={stunt:'Stunt jump',basejump:'Base jump',knife:'Knife flight',bridge:'Under the bridge',magazine:'Magazine',safe:'Safe'};
function activityIdentity(key,title){
 let name=String(title||'');
 if(['stunt','basejump','knife','bridge'].includes(key)){
  name=name.replace(/^(?:Stunt jump|Base jump|Knife flight|Under.the.bridge flight|Under the Bridge)\s*(?:\d+\/\d+)?\s*:\s*/i,'').replace(/\s+(?:Stunt Jump|Base Jump|Knife Flight)$/i,'');
 }else if(key==='magazine')name=name.replace(/^Magazine:\s*/i,'');
 else if(key==='safe')name=name.replace(/\s*\(code \d+\)$/i,'');
 const keyName=norm(name);return keyName.length>=5?keyName:'';
}
const crossKind={
 safe:['Safe'],hoop:['Basketball hoop'],bridge:['Under the bridge'],weapon:['Weapon pickup','Unique weapon'],
 smash:["Smash 'n' Grab"],bank:['Bank job'],payday:['Payday loan store'],other:['Easter egg'],meditation:['Meditation spot'],
 basejump:['Base jump'],stunt:['Stunt jump'],knife:['Knife flight'],towatm:['Tow ATM'],race:['Race']
};
export function buildGeographicCrosswalk(entries,data,creator){
 const raw=[],byName=new Map(),byOriginalId=new Map(),byLandmarkOriginalId=new Map(),byCard=new Map(),byActivity=new Map(),sourceNames=new Map(),entryByURL=new Map(),bySourceId=new Map(),byEntry=new Map(),landmarkById=new Map(),rawByEntry=new Map(),blockedSourceIds=new Set();
 for(const dataset of ['locations','collectibles'])for(const r of creator?.datasets?.[dataset]?.rows||[]){
  if(!finite(r.map_x)||!finite(r.map_y)||!r.url?.startsWith('https://gtatown.com/locations/')||!norm(r.name))continue;
  const row={...r,kind:dataset==='locations'?'Location':'Collectible'};raw.push(row);add(byName,norm(r.name),row);if(dataset==='collectibles'&&r.type==='Collectible card')add(byCard,cardIdentity(r.name),row);if(dataset==='collectibles')for(const [key,type] of Object.entries(activityTypes)){if(norm(r.type)===norm(type)&&activityIdentity(key,r.name))add(byActivity,key+'|'+activityIdentity(key,r.name),row);}const original=String(r.slug||r.url.split('/').at(-1)||'').match(/-o([a-z0-9]+)$/i);if(original)add(byOriginalId,norm(original[1]),row);const landmark=String(r.slug||r.url.split('/').at(-1)||'').match(/-(l\d+)$/i);if(dataset==='locations'&&landmark)add(byLandmarkOriginalId,norm(landmark[1]),row);
 }
 entries.forEach((e,i)=>{if(!['Location','Collectible'].includes(e.kind))return;for(const u of unique([e.source,...(e.relatedSources||[]).map(r=>r.url)]))if(String(u).startsWith('https://gtatown.com/locations/'))add(entryByURL,url(u),i);});
 for(const t of raw)for(const i of unique(entryByURL.get(url(t.url))||[]))if(entries[i].kind===t.kind)add(rawByEntry,i,t);
 const rows=[...(data.locations||[]),...(data.places||[])].filter(r=>!r.spoiler&&!r.alias&&coords(r).every(finite)&&norm(r.title));
 for(const r of rows)add(sourceNames,norm(r.title),r);
 const anchors=rows.filter(r=>sourceNames.get(norm(r.title))?.length===1&&byName.get(norm(r.title))?.length===1).map(r=>dist(r,byName.get(norm(r.title))[0]));
 const inliers=anchors.filter(d=>d<=8).length;
 const calibration={anchors:anchors.length,inliers,scale:64,tolerance:8,enabled:anchors.length>=100&&inliers/anchors.length>=0.75};
 if(!calibration.enabled)return {bySourceId,byEntry,landmarkById,rawByEntry,blockedSourceIds,calibration};
 const sourceIdIndex=new Map();for(const r of rows)add(sourceIdIndex,norm(r.id),r);
 for(const r of rows){
  const original=r.sourceKey==='places'&&/^l\d+$/i.test(r.id)?(byLandmarkOriginalId.get(norm(r.id))||[]):(byOriginalId.get(norm(r.id))||[]);
  const sharedId=original.length===1&&sourceIdIndex.get(norm(r.id))?.length===1&&dist(r,original[0])<=8;
  let candidates=sharedId?original:(byName.get(norm(r.title))||[]).filter(t=>dist(r,t)<=8&&(t.kind===r.kind||(r.kind==='Location'&&t.kind==='Collectible'&&(crossKind[r.attributes['Map category']]||[]).some(x=>norm(x)===norm(t.type)))));
  let cardAlias=false;
  if(!original.length&&!candidates.length&&r.attributes?.['Map category']==='card'&&cardIdentity(r.title)){
   candidates=(byCard.get(cardIdentity(r.title))||[]).filter(t=>dist(r,t)<=8);cardAlias=candidates.length===1;
  }
  let activityAlias=false;
  const activity=r.attributes?.['Map category'];
  if(!original.length&&!candidates.length&&Object.hasOwn(activityTypes,activity)&&activityIdentity(activity,r.title)){
   candidates=(byActivity.get(activity+'|'+activityIdentity(activity,r.title))||[]).filter(t=>dist(r,t)<=8);activityAlias=candidates.length===1;
  }
  // A contradictory original identifier cannot be bypassed with a name-only match.
  if(original.length&&!sharedId){blockedSourceIds.add(r.id);continue;}
  if(candidates.length!==1)continue;
  const t=candidates[0],matches=unique(entryByURL.get(url(t.url))||[]).filter(i=>entries[i].kind===t.kind);
  if(matches.length!==1)continue;
  const i=matches[0];add(byEntry,i,{sourceId:r.id,index:i,url:t.url,distance:dist(r,t),method:sharedId?'shared upstream ID + coordinates':cardAlias?'card collection + variant + coordinates':activityAlias?'activity type + named target + coordinates':'name + coordinates'});
 }
 for(const [i,matches] of byEntry){const shared=matches.filter(m=>m.method==='shared upstream ID + coordinates');const selected=shared.length===1?shared[0]:matches.length===1?matches[0]:null;if(selected)bySourceId.set(selected.sourceId,selected);}
 calibration.sharedIdMatches=[...bySourceId.values()].filter(m=>m.method==='shared upstream ID + coordinates').length;
 calibration.cardAliasMatches=[...bySourceId.values()].filter(m=>m.method==='card collection + variant + coordinates').length;
 calibration.activityAliasMatches=[...bySourceId.values()].filter(m=>m.method==='activity type + named target + coordinates').length;
 // GTADB uses centered game coordinates. Its transform is documented by Open GTA 6 Map.
 // Verify the transformation on shared source IDs before using it independently.
 const placeById=new Map(rows.filter(r=>r.sourceKey==='places').map(r=>[r.id,r]));
 const landmarkRows=(data.landmarks||[]).filter(r=>finite(r.attributes?.['GTADB game X'])&&finite(r.attributes?.['GTADB game Y'])&&norm(r.title));
 const projected=r=>[(r.attributes['GTADB game X']+16384)*2,(16384-r.attributes['GTADB game Y'])*2];
 const errors=landmarkRows.flatMap(r=>{const p=placeById.get(r.id);if(!p||norm(p.title)!==norm(r.title))return [];const [x,y]=projected(r);return [Math.hypot(x-coords(p)[0]*64,y-coords(p)[1]*64)];});
 const good=errors.filter(x=>x<=8).length;
 calibration.landmarkAnchors=errors.length;calibration.landmarkInliers=good;calibration.landmarkEnabled=errors.length>=100&&good/errors.length>=0.75;
 if(calibration.landmarkEnabled){
  const claimed=new Map();
  for(const r of landmarkRows){
   const [x,y]=projected(r),original=byLandmarkOriginalId.get(norm(r.id))||[],near=t=>t.kind==='Location'&&Math.hypot(x-t.map_x,y-t.map_y)<=8;
   const shared=original.length===1&&near(original[0]);
   if(original.length&&!shared)continue;
   const c=shared?original:(byName.get(norm(r.title))||[]).filter(near);
   if(c.length!==1)continue;
   const targets=unique(entryByURL.get(url(c[0].url))||[]).filter(i=>entries[i].kind==='Location');
   if(targets.length===1)add(claimed,targets[0],{id:r.id,index:targets[0],url:c[0].url,method:shared?'GTADB landmark ID + projected coordinates':'GTADB name + projected coordinates'});
  }
  for(const [i,v] of claimed){const shared=v.filter(r=>r.method==='GTADB landmark ID + projected coordinates');const chosen=shared.length===1?shared[0]:v.length===1?v[0]:null;if(chosen)landmarkById.set(chosen.id,chosen);}
  calibration.landmarkIdMatches=[...landmarkById.values()].filter(r=>r.method==='GTADB landmark ID + projected coordinates').length;
 }
 return {bySourceId,byEntry,landmarkById,rawByEntry,blockedSourceIds,calibration};
}
