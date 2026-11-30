// Research-backed faction dossiers, 2026-11-30. Original summaries; no copied editorial prose.
// Story appearances are limited to mission names and broad relationships, not outcomes.
import {archiveMembership} from './masterArchive.mjs';
export const factionResearch = [
  {
    "key": "kingfishers",
    "title": "Kingfishers",
    "type": "Smuggling gang",
    "group": "gangs",
    "area": "Grassrivers, South Leonida",
    "operations": 3,
    "activities": "Drug smuggling, contraband and exotic animal trafficking",
    "description": "The Kingfishers are a rural criminal network whose familiarity with the wetlands shapes their place in Leonida’s underworld.",
    "facts": {
      "Locations": "Sunrise RV Park; Grassrivers",
      "Rivals": "Brian Heder's network",
      "Missions": "Gone Fishing; Swamped"
    },
    "sources": [
      [
        "GTA Base — faction",
        "https://www.gtabase.com/gta-6/gangs/kingfishers"
      ],
      [
        "GTATracker — faction",
        "https://gtatracker.gg/vi/db/gangs/kingfishers"
      ],
      [
        "GTA Base — story mission",
        "https://www.gtabase.com/gta-6/missions/swamped"
      ],
      [
        "GTA Base — Gone Fishing",
        "https://www.gtabase.com/gta-6/missions/gone-fishing"
      ]
    ]
  },
  {
    "key": "kolt-associates",
    "title": "Kolt & Associates",
    "aliases": [
      "Kolts & Associates",
      "Kolt and Associates"
    ],
    "type": "Criminal organization",
    "group": "gangs",
    "area": "Port Gellhorn, Kelly County",
    "operations": 5,
    "activities": "Illicit painkiller distribution, contraband and intimidation",
    "description": "A family-run criminal enterprise with a foothold along Leonida’s Gulf Coast.",
    "facts": {
      "Founder": "Barbara Kolt",
      "Members": "Drew, Kasy and Ethan Kolt (reported management; surnames not independently checked)",
      "Locations": "Kingpin Bowling; June Warehouse; La Cascara Motel; Brooks Boatworks",
      "Rivals": "Dunk and Vicki (story conflict)"
    },
    "sources": [
      [
        "GTA Base — faction",
        "https://www.gtabase.com/gta-6/gangs/kolt-associates"
      ],
      [
        "GTA Master — operations",
        "https://gtamaster.com/gta-6/100-percent-walkthrough/gangs/"
      ]
    ]
  },
  {
    "key": "m7",
    "title": "M7",
    "aliases": [
      "Marabunta Grande",
      "M7 / Marabunta Grande"
    ],
    "type": "Salvadoran street gang",
    "group": "gangs",
    "area": "Hamlet, South Leonida",
    "operations": 2,
    "activities": "Drug distribution and extortion",
    "description": "M7 has a local presence in Hamlet and features in Mia Caminos’s side story.",
    "facts": {
      "Reported association": "Community references connect M7 to Marabunta Grande; the exact relationship has not been explicitly confirmed by Rockstar.",
      "Visual identity": "Blue clothing and facial tattoos",
      "Possible real-world inspiration": "MS-13 (editorial comparison; not an official Rockstar statement)"
    },
    "sources": [
      [
        "GTA Base — faction",
        "https://www.gtabase.com/gta-6/gangs/m7"
      ],
      [
        "MapHeist — M7 analysis",
        "https://mapheist.com/pt/analysis/gta-6-gang-m7/"
      ]
    ]
  },
  {
    "key": "la-polilla-negra",
    "title": "La Polilla Negra",
    "type": "Colombian cartel",
    "group": "cartels",
    "area": "Watson Bay, Mariana County",
    "operations": 2,
    "activities": "International narcotics trafficking",
    "description": "A cartel with a presence in Leonida and an international criminal background involving former paramilitaries.",
    "facts": {
      "Locations": "Watson Bay",
      "Missions": "The Missing Link",
      "Rivals": "Raul Bautista's crew (mission conflict)"
    },
    "sources": [
      [
        "GTA Base — faction",
        "https://www.gtabase.com/es/gta-6/gangs/la-polilla-negra"
      ],
      [
        "GTA Wiki — Nicole Park",
        "https://thegta.wiki/wiki/nicole-park/"
      ],
      [
        "LeonidaInsights — mission groups",
        "https://leonidainsights.com/en/world/groups/"
      ]
    ]
  },
  {
    "key": "final-chapter",
    "title": "Final Chapter",
    "aliases": [
      "Final Chapter MC"
    ],
    "type": "Outlaw motorcycle club",
    "group": "clubs",
    "area": "Ambrosia",
    "operations": 4,
    "activities": "Drug trafficking and extortion",
    "description": "Ambrosia’s outlaw motorcycle club carries a distinct identity within the industrial heartland.",
    "facts": {
      "Reported founding year": "1982 (club patch)",
      "Visual identity": "Black motorcycle club vests and patches",
      "Locations": "Hog Stars Garage; Irons Building Supply",
      "Missions": "Clear Skies",
      "Rivals": "Devil's Dozen and Donnie (mission encounter)",
      "Possible real-world inspiration": "Bandidos MC and Warlocks MC (community comparisons; not publisher-confirmed)"
    },
    "sources": [
      [
        "GTA Base — faction",
        "https://www.gtabase.com/gangs/gta-6/final-chapter-mc"
      ],
      [
        "GTATracker — faction",
        "https://gtatracker.gg/vi/db/gangs/final-chapter"
      ],
      [
        "GTA Base — Clear Skies",
        "https://www.gtabase.com/gta-6/missions/clear-skies"
      ]
    ]
  },
  {
    "key": "san4san",
    "title": "San4San",
    "aliases": [
      "San 4 San",
      "S4S"
    ],
    "type": "Haitian street gang",
    "group": "gangs",
    "area": "La Perle, Vice City",
    "operations": 5,
    "activities": "Drug distribution and illicit trade",
    "description": "San4San is rooted in Vice City’s street culture, with its identity also documented in pre-release promotional footage.",
    "facts": {
      "Members": "Raymond and Ernesto (reported affiliates)",
      "Locations": "Sound4Sound Studio; La Perle Trap House; JanJak's Garage",
      "Visual identity": "S4S lettering and jewelry",
      "Reveal history": "Development references surfaced in 2022; Trailer 1 subsequently showed S4S jewelry.",
      "Possible real-world inspiration": "Zoe Pound (community interpretation, not publisher-confirmed)"
    },
    "sources": [
      [
        "GTA Base — faction",
        "https://www.gtabase.com/es/bandas/gta-6/san4san"
      ],
      [
        "GTA Wiki — San4San",
        "https://thegta.wiki/wiki/san4san/"
      ],
      [
        "GTA Base — Raymond",
        "https://www.gtabase.com/pt/personagens/gta-6/raymond"
      ],
      [
        "GTA Base — Ernesto",
        "https://www.gtabase.com/pt/personagens/gta-6/ernesto"
      ]
    ]
  },
  {
    "key": "ptt-youngin",
    "title": "PTT Youngin$",
    "aliases": [
      "PTT Youngins",
      "PTT Youngin"
    ],
    "type": "Street gang",
    "group": "gangs",
    "area": "Southside, Vice City",
    "operations": 2,
    "activities": "Illegal goods and street crime",
    "description": "A Southside crew whose online visibility is part of its identity. Rockstar explicitly names the group in its edition information.",
    "facts": {
      "Visual identity": "Neon green, cyan and magenta (community descriptions)",
      "Edition-exclusive activity": "Ultimate Edition adds one illegal-goods operation, separate from the 39 base-game operations."
    },
    "sources": [
      [
        "Rockstar Support — editions",
        "https://support.rockstargames.com/articles/4QfG4FmZCf5W1gS8jy4UVT/grand-theft-auto-vi-platform-editions-and-versions"
      ],
      [
        "GTA Base — faction",
        "https://www.gtabase.com/es/bandas/gta-6/ptt-youngin"
      ],
      [
        "GTA Base — compounds",
        "https://www.gtabase.com/gta-6/map/?feature=gang-compound"
      ]
    ]
  },
  {
    "key": "guardia-brothers",
    "title": "The Guardia Brothers",
    "aliases": [
      "Guardia Brothers"
    ],
    "type": "Cuban mob",
    "group": "mafia",
    "area": "Little Cuba, Vice City",
    "operations": 3,
    "activities": "Organized drug trafficking, extortion and robbery",
    "description": "A multigenerational criminal organization with ties to Vice City’s Cuban underworld and several story contacts.",
    "facts": {
      "Rivals": "Raul Bautista's crew; Yago Jiménez (story conflicts)",
      "Missions": "Crosstown Traffic; Brother to Brother",
      "Reveal history": "The name was reported in development material in 2022; subsequent gameplay guides document the organization."
    },
    "sources": [
      [
        "GTA Base — faction",
        "https://www.gtabase.com/pt/gta-6/gangs/the-guardia-brothers"
      ],
      [
        "LeonidaInsights — story appearances",
        "https://leonidainsights.com/en/world/groups/guardia-brothers/"
      ],
      [
        "GTA Base — Brother to Brother",
        "https://www.gtabase.com/gta-6/strangers/brother-to-brother"
      ]
    ]
  },
  {
    "key": "other-criminals",
    "title": "Other Criminals",
    "type": "Independent criminal activity",
    "group": "factions",
    "area": "Across Leonida",
    "operations": 13,
    "activities": "Independent drug operations, illicit goods, vehicle theft and exotic animal trafficking",
    "description": "A progress-menu grouping for unaffiliated criminal operations, not a single gang or a unified hierarchy.",
    "facts": {
      "Classification": "Progress category; no shared leadership or membership is established."
    },
    "sources": [
      [
        "GTA Base — independent criminals",
        "https://www.gtabase.com/gta-6/gangs/other-criminals"
      ],
      [
        "GTA Dojo — operations breakdown",
        "https://gtadojo.com/guides/all-gang-locations"
      ]
    ]
  },
  {
    "key": "raul-bautista-crew",
    "title": "Raul Bautista's Crew",
    "aliases": [
      "Raul Bautista Crew",
      "Raul's Crew"
    ],
    "type": "Heist crew",
    "group": "factions",
    "area": "Vice City and wider Leonida",
    "description": "A story-centered crew organized around veteran bank robber Raul Bautista. Rockstar’s character material establishes his recruitment of talented partners for ambitious scores.",
    "activities": "Bank robberies and high-value heists",
    "facts": {
      "Leader": "Raul Bautista",
      "Members": "Andrea; Karim; Nicole Park; Jason Duval and Lucia Caminos (collaborators)",
      "Rivals": "Kordell Grant's crew; Guardia Brothers; La Polilla Negra",
      "Missions": "The Missing Link; Heavy Lifting"
    },
    "sources": [
      [
        "Rockstar Games — character profiles",
        "https://www.rockstargames.com/VI/only-in-leonida/jason"
      ],
      [
        "GTA Wiki — Andrea",
        "https://thegta.wiki/wiki/andrea/"
      ],
      [
        "GTA Wiki — Karim",
        "https://thegta.wiki/wiki/karim/"
      ],
      [
        "GTA Wiki — Nicole Park",
        "https://thegta.wiki/wiki/nicole-park/"
      ],
      [
        "PowerPyx — Heavy Lifting",
        "https://www.powerpyx.com/gta-6-heavy-lifting-bring-raul-the-hard-drive-walkthrough"
      ]
    ]
  },
  {
    "key": "kordell-grant-crew",
    "title": "Kordell Grant's Crew",
    "aliases": [
      "Kordell Grant Crew",
      "Ajax Gym Crew"
    ],
    "type": "Heist crew",
    "group": "factions",
    "area": "Ajax Gym, Vice City",
    "description": "A competing crew associated with Kordell Grant and the Ajax Gym. Its plans draw Raul Bautista’s attention during the story.",
    "activities": "Armored vehicle robberies and major heists",
    "facts": {
      "Leader": "Kordell Grant",
      "Members": "Raina Koleva; Francisco “Cisco” Delgado; Nate Bozer (reported)",
      "Rivals": "Raul Bautista's crew",
      "Missions": "Heavy Lifting"
    },
    "sources": [
      [
        "PowerPyx — Kordell Grant",
        "https://www.powerpyx.com/gta-6-kordell-grant-character/"
      ],
      [
        "PowerPyx — Heavy Lifting",
        "https://www.powerpyx.com/gta-6-heavy-lifting-bring-raul-the-hard-drive-walkthrough"
      ],
      [
        "GTAMI — crew profile",
        "https://gtami.com/en/people/kordell-grant/"
      ]
    ]
  },
  {
    "key": "brian-heder-network",
    "title": "Brian Heder's Network",
    "aliases": [
      "Brian Heder's Crew",
      "Brian Heder Network",
      "Heder Crew"
    ],
    "type": "Smuggling network",
    "group": "factions",
    "area": "Leonida Keys",
    "description": "An established smuggling network centered on Brian Heder and his boatyard. Rockstar introduces Brian as a long-standing drug runner working with his wife Lori.",
    "activities": "Narcotics smuggling and local criminal dealings",
    "facts": {
      "Leader": "Brian Heder",
      "Members": "Lori Heder; Jason Duval; Cal Hampton; Donnie (associates)",
      "Locations": "Brian's Boat Works & Marina, Key Lento",
      "Rivals": "Kingfishers",
      "Missions": "Gone Fishing; Swamped"
    },
    "sources": [
      [
        "Rockstar Games — character profiles",
        "https://www.rockstargames.com/VI/only-in-leonida/jason"
      ],
      [
        "GTA Wiki — Brian Heder",
        "https://thegta.wiki/wiki/brian-heder/"
      ],
      [
        "GTA Wiki — marina",
        "https://thegta.wiki/wiki/brians-boat-works-marina/"
      ],
      [
        "GTA Base — Gone Fishing",
        "https://www.gtabase.com/gta-6/missions/gone-fishing"
      ]
    ]
  },
  {
    "key": "only-raw-records",
    "title": "Only Raw Records",
    "aliases": [
      "Boobie Ike / Only Raw Records",
      "Boobie Ike's Network",
      "Boobie Ike's Empire"
    ],
    "type": "Record label with underworld connections",
    "group": "record-labels",
    "area": "Vice City",
    "description": "Boobie Ike’s partnership with Dre'Quan Priest connects the city’s music business to his broader commercial empire. Rockstar’s character profiles explicitly link Boobie’s wealth to drug money.",
    "activities": "Music production and artist management; associated criminal financing",
    "facts": {
      "Members": "Boobie Ike; Dre'Quan Priest",
      "Affiliations": "Real Dimez (Bae-Luxe and Roxy; signed artists, not confirmed gang members)",
      "Classification": "Business network rather than a territorial gang."
    },
    "sources": [
      [
        "Rockstar Games — character profiles",
        "https://www.rockstargames.com/VI/only-in-leonida/jason"
      ]
    ]
  },
  {
    "key": "devils-dozen",
    "title": "Devil's Dozen",
    "aliases": [
      "Devils Dozen",
      "Devil's Dozen MC"
    ],
    "type": "Criminal group",
    "group": "factions",
    "area": "Northwestern wetlands (reported encounter)",
    "description": "A group encountered through Donnie during Clear Skies. Its broader hierarchy, membership and precise organization type are not established.",
    "facts": {
      "Missions": "Clear Skies",
      "Rivals": "Final Chapter (documented encounter)"
    },
    "sources": [
      [
        "GTATracker — faction",
        "https://gtatracker.gg/vi/db/gangs/devils-dozen"
      ],
      [
        "LeonidaInsights — group",
        "https://leonidainsights.com/en/world/groups/devils-dozen/"
      ],
      [
        "GTA Base — Clear Skies",
        "https://www.gtabase.com/gta-6/missions/clear-skies"
      ]
    ]
  },
  {
    "key": "perros-malos",
    "title": "Perros Malos",
    "type": "Mentioned criminal group",
    "group": "factions",
    "area": "Vice City (reported)",
    "description": "A group referenced in the story through a social media post. A defined territory, leadership and operational structure have not been independently established.",
    "facts": {
      "Missions": "The Missing Link",
      "Evidence scope": "Reported in-game mention; no confirmed territorial operation count."
    },
    "sources": [
      [
        "LeonidaInsights — group",
        "https://leonidainsights.com/en/world/groups/perros-malos/"
      ],
      [
        "GTA VI Explorer — mission reference",
        "https://six.mics.dev/missions/ban-carte"
      ]
    ]
  },
  {
    "key": "drumboyz",
    "title": "Drumboyz",
    "type": "Street gang",
    "group": "gangs",
    "area": "Belville",
    "description": "A gang documented through the Belville compound. Published information about its leadership and story involvement remains limited.",
    "facts": {
      "Locations": "Belville compound",
      "Evidence scope": "Community map documentation; not listed among the eight principal operation gangs."
    },
    "sources": [
      [
        "GTA Base — gang compounds",
        "https://www.gtabase.com/gta-6/map/?feature=gang-compound"
      ],
      [
        "GTA6MAP — compounds",
        "https://gta6map.io/pt/location/gang-compound"
      ]
    ]
  },
  {
    "key": "east-coast-ballas",
    "title": "East Coast Ballas",
    "type": "Reported mention",
    "group": "factions",
    "description": "A community reference reports that Lucia encountered members during her imprisonment. This has not been independently corroborated; no active Leonida faction, territory or operations are established.",
    "facts": {
      "Evidence scope": "Single-source reported mention, not a verified active gang."
    },
    "sources": [
      [
        "GTA Base — Other Criminals",
        "https://www.gtabase.com/gta-6/gangs/other-criminals"
      ]
    ]
  }
];
const norm = v => String(v ?? '').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');
const placeholder='/images/creator-data-placeholder.svg';
const operationSources=[["GTA Base — operation map","https://www.gtabase.com/gta-6/map/?feature=gang-operation"],["PowerPyx — operation checklist","https://www.powerpyx.com/gta-6-all-illegal-gang-operations-locations/"]];
export function enrichFactionDossiers(existing){
 const entries=[...existing], report={updated:0,added:0,ambiguous:[]};
 for(const row of factionResearch){
  const names=new Set([row.title,...(row.aliases||[])].map(norm));
  const matches=entries.flatMap((e,i)=>e.kind==='Organization'&&names.has(norm(e.title))?[i]:[]);
  if(matches.length>1){report.ambiguous.push(row.title);continue;}
  const old=matches.length?entries[matches[0]]:null;
  const id=old?.id||'faction-'+row.key;
  const path=old?.path||'/archive/organizations/'+row.group+'/'+id;
  if(!old&&entries.some(e=>e.id===id||e.path===path))throw Error('Faction identity collision: '+id);
  const links=[...(row.sources||[]),...(row.operations!==undefined?operationSources:[])].map(([label,url])=>({label,url}));
  const seen=new Set();
  const relatedSources=[...(old?.relatedSources||[]),...(old?.source?[{label:'Previous source reference',url:old.source}]:[]),...links].filter(s=>s.url&&!seen.has(s.url)&&seen.add(s.url));
  const attrs={...old?.attributes,Type:row.type,...(row.area?{Territory:row.area}:{}),...(row.operations!==undefined?{Operations:row.operations}:{}),...(row.activities?{Activities:row.activities}:{}),...row.facts};
  const item={image:placeholder,imageFallback:placeholder,placeholderImage:true,...old,id,path,title:old?.title||row.title,kind:'Organization',category:old?.category||row.type,description:row.description,paragraphs:[],details:[],attributes:attrs,status:'Community reference',source:links[0].url,relatedSources,verifiedOn:'2026-11-30',collections:[...new Set([...(old?.collections||[]),'gangs','archive','archive/organizations','archive/organizations/'+row.group,...(row.operations!==undefined&&row.key!=='other-criminals'?['archive/organizations/gangs']:[])])]};
  item.collections=[...new Set([...item.collections,...archiveMembership(item)])];
  if(matches.length){entries[matches[0]]=item;report.updated++;}else{entries.push(item);report.added++;}
 }
 return {entries,...report};
}
