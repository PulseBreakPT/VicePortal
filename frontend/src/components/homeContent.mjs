// Editorial priority: expected player utility, not measured visitor analytics.
export const quickDestinations=[
 ['Missions','/missions','Film'],['Characters','/characters','Users'],
 ['Vehicles','/vehicles','CarFront'],['Weapons','/weapons','Crosshair'],['Cheats','/guides/cheats','Gamepad2'],['Trophies','/trophies','Trophy'],
];
export const hubDestinations=[
 ['online','GTA VI Online','Multiplayer references','vice_city_12','/online','Users'],
 ['guides','Guides','Help for every part of Leonida','guides-preview','/guides','BookOpen'],
 ['collectibles','Collectibles','Keep an eye out','grassrivers_03','/collectibles','Search'],
 ['mechanics','Gameplay mechanics','Systems on record','garage-preview','/mechanics','Gamepad2'],
 ['activities','Activities','Things to do','mount_kalaga_national_park_01','/activities','Compass'],
 ['properties','Properties','Places to call your own','vice_city_09','/properties','House'],
];
export const homeLinkGroups=[
 {title:'Progress',links:[['100% completion','/progress/100-percent'],['Challenges','/challenges'],['Saved atlas','/saved']]},
 {title:'Player tools',links:[['Money & economy','/guides/money'],['Vice Fits','/guides/fits']]},
 {title:'Life in Leonida',links:[['Locations','/locations'],['Gangs & factions','/gangs'],['Radio stations','/radio'],['Animals & wildlife','/animals'],['Clubs & nightlife','/nightlife'],['Fictional brands','/brands']]},
];

// One owner per homepage destination; the visual preview is deliberately not a link.
export const atlasTools=[
 {id:'progress',title:'Progress',icon:'CheckCircle2',thumb:'vice_city_12',path:'/progress',caption:'Checklist, trophies & finds'},
 {id:'timeline',title:'Story timeline',icon:'Send',thumb:'story-preview',path:'/story/timeline',caption:'Story events on record'},
 {id:'rankings',title:'Vehicle rankings',icon:'CarFront',thumb:'garage-preview',path:'/vehicles/rankings',caption:'Compare documented performance'},
 {id:'prices',title:'Global price index',icon:'BookOpen',thumb:'rs-poster-2',path:'/game/prices',caption:'Platform and regional prices'},
 {id:'compare',title:'Compare vehicles',icon:'CarFront',thumb:'vice_city_24',path:'/compare',caption:'Compare rides'},
 {id:'weapon-compare',title:'Compare weapons',icon:'Crosshair',thumb:'weapon-556',path:'/weapons/compare',caption:'Compare equipment'},
];
export const mapDestination='/map';
export const editorialDestinations=['/game','/news','/screenshots','/experience','/videos/trailer-2'];
export const homepageDestinations=[...quickDestinations.map(x=>x[1]),...hubDestinations.map(x=>x[4]),...homeLinkGroups.flatMap(g=>g.links.map(x=>x[1])),...atlasTools.map(x=>x.path),mapDestination,...editorialDestinations];
