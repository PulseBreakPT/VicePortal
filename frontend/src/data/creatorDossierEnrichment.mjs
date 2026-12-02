// Named dossier fields drawn only from the committed, pre-licence-change export.
// An exact record URL, matching kind and matching title are required; a sitemap
// URL is discovery evidence, not sufficient permission or evidence for a fact.
export const LEGACY_EXPORT_CUTOFF=Date.parse('2026-12-02T00:00:00Z');

const SPECS={
 vehicles:{kind:'Vehicle',pattern:/^\/garage\/vehicles\/[^/]+$/,summary:'summary',fields:[
  ['Manufacturer','manufacturer',['Maker','Brand']],['Class','class',['Vehicle class']],['Type','type',['Vehicle type']],
  ['Seats','seats',['Seat count']],['Drive','drivetrain',['Drivetrain']],['Edition','edition',[]],['Game mode','mode',[]],
  ['Real-life reference','real_life',['Real life','Real-Life Inspiration']],['Top speed','top_speed_mph',['Top speed (mph)'],v=>Number.isFinite(Number(v))&&Number(v)>0?Number(v)+' mph (source-reported)':null],
 ]},
 weapons:{kind:'Weapon',pattern:/^\/garage\/weapons\/[^/]+$/,summary:'summary',fields:[
  ['Manufacturer','manufacturer',['Maker','Brand']],['Type','class',['Class','Weapon type']],['Edition','edition',[]],
  ['Clip size','clip_size',['Magazine','Magazine size','Capacity']],['Availability','unlock',['Unlock','Unlock requirement','Acquisition']],
  ['Attachments','attachments',[]],['Real life','real_life',['Real-life reference','Real-Life Inspiration']],
 ]},
 missions:{kind:'Mission',pattern:/^\/track\/missions\/[^/]+$/,summary:'summary',fields:[
  ['Story order','order',['Order','Mission order','Sequence']],['Chapter','chapter',['Chapter name','Chapter number']],
  ['Protagonist','protagonist',['Playable character','Play as']],
 ]},
 trophies:{kind:'Trophy',pattern:/^\/track\/trophies\/[^/]+$/,fields:[]},
 challenges:{kind:'Challenge',pattern:/^\/challenges\/[^/]+$/,fields:[
  ['Target','target',['Target count']],['Missable','missable',[]],['Quick win','quick_win',[]],
 ]},
};

const exact=v=>String(v??'').normalize('NFKC').replace(/[‘’]/g,"'").trim().replace(/\s+/gu,' ').toLowerCase();
const fieldKey=v=>exact(v).replace(/[^a-z0-9]/g,'');
const known=v=>['string','number','boolean'].includes(typeof v)&&String(v).trim()!==''&&!/^(?:not verified|unknown|unverified|not (?:known|confirmed|available|documented)|pending|n\/a\b|tbd\b)/i.test(String(v).trim());
const protectedRow=v=>/^(?:true|1|yes|y|spoiler|hidden)$/i.test(String(v??''));
export function gtaTownRecordURL(value){
 try{const u=new URL(value);if(u.origin!=='https://gtatown.com'||u.username||u.password||u.search||u.hash)return null;
  const path=u.pathname.replace(/\/+$/,'');return path&&path!=='/'?'https://gtatown.com'+path:null;
 }catch{return null;}
}
const sources=entry=>[...new Set([entry.source,...(entry.relatedSources||[]).map(ref=>ref?.url)].map(gtaTownRecordURL).filter(Boolean))];
const emptyDescription=(entry,key)=>!known(entry.description)||[
 entry.title+' is listed in the GTA Town vehicle catalogue. The manufacturer and class are attributed to that source.',
 entry.title+' is listed in the GTA Town public '+key+' dataset. Details below are reproduced as community data; unknown fields are not inferred.',
 entry.title+' is indexed in the Vice Atlas. No additional description has been verified for this record.',
].some(text=>exact(text)===exact(entry.description));

export function enrichCreatorDossiers(entries,snapshot){
 const counts={matches:0,attributed:0,changed:0,overviews:0,fields:0,ambiguous:0,spoilerSkipped:0,byKind:{},excludedDatasets:[]};
 const index=new Map(),claimed=new Set();
 for(const [key,spec] of Object.entries(SPECS)){
  const data=snapshot?.datasets?.[key],stamp=Date.parse(data?.fetchedAt);
  if(!Array.isArray(data?.rows)||!Number.isFinite(stamp)||stamp>=LEGACY_EXPORT_CUTOFF){counts.excludedDatasets.push(key);continue;}
  for(const row of data.rows){
   const url=gtaTownRecordURL(row?.url);
   if(!url||!spec.pattern.test(new URL(url).pathname)||!known(row.name)||!row.slug||new URL(url).pathname.split('/').at(-1)!==row.slug)continue;
   const lookup=spec.kind+'\n'+url;
   if(claimed.has(lookup)){index.delete(lookup);continue;}
   claimed.add(lookup);index.set(lookup,{row,key,spec,url});
  }
 }
 const candidates=entries.map(entry=>{
  const hits=sources(entry).map(url=>index.get(entry.kind+'\n'+url)).filter(hit=>hit&&exact(hit.row.name)===exact(entry.title));
  if(hits.length!==1){if(hits.length>1)counts.ambiguous++;return null;}
  return hits[0];
 });
 const uses=new Map();
 for(const hit of candidates)if(hit)uses.set(hit.url,(uses.get(hit.url)||0)+1);
 const result=entries.map((entry,i)=>{
  const hit=candidates[i];if(!hit)return entry;
  if(uses.get(hit.url)!==1){counts.ambiguous++;return entry;}
  if(protectedRow(hit.row.spoiler)&&!entry.spoiler){counts.spoilerSkipped++;return entry;}
  const {key,row,spec,url}=hit;
  const kind=counts.byKind[entry.kind]??={matched:0,changed:0,overviews:0,fields:0};
  counts.matches++;kind.matched++;
  const credited={...entry,gtaTownRecordUrl:url};counts.attributed++;
  const attributes={...entry.attributes};
  let fieldCount=0,description=entry.description,paragraphs=entry.paragraphs,overview=false;
  for(const [name,field,aliases,format] of spec.fields){
   const raw=row[field];if(!known(raw))continue;
   const value=format?format(raw):raw;if(!known(value))continue;
   const keys=new Set([name,...aliases].map(fieldKey));
   const previous=Object.keys(attributes).filter(k=>keys.has(fieldKey(k)));
   if(previous.some(k=>known(attributes[k])))continue;
   attributes[previous[0]||name]=value;fieldCount++;
  }
  const summary=row[spec.summary];
  if(known(summary)&&typeof summary==='string'&&emptyDescription(entry,key)&&
     !(paragraphs||[]).some(p=>exact(p).includes(exact(summary)))){
   // Move an identical, source-backed summary into the overview rather than display two copies.
   const duplicate=Object.entries(attributes).filter(([key,value])=>fieldKey(key)==='summary'&&exact(value)===exact(summary));
   const alreadyOwned=Object.entries(attributes).some(([key,value])=>fieldKey(key)!=='summary'&&exact(value)===exact(summary));
   if(!alreadyOwned){
    for(const [key] of duplicate)delete attributes[key];
    description=summary.trim();overview=true;
   }
  }
  if(!fieldCount&&!overview)return credited;
  kind.changed++;counts.changed++;kind.fields+=fieldCount;counts.fields+=fieldCount;
  if(overview){kind.overviews++;counts.overviews++;}
  const relatedSources=entry.source===url||(entry.relatedSources||[]).some(s=>gtaTownRecordURL(s?.url)===url)?entry.relatedSources:
     [...(entry.relatedSources||[]),{label:'GTA Town · archived creator record (CC BY 4.0)',url}];
  return {...credited,description,attributes,relatedSources};
 });
 return {entries:result,counts};
}
