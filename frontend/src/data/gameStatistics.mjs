// Dated reference counts, not Vice Atlas inventory or a sum of the game.
export const statisticsChecked='2026-11-30';
export const statisticsSources={
 progress:{title:'PowerPyx · In-game Progress Database',url:'https://www.powerpyx.com/gta-6-collectible-guide-progress-database/'},
 completion:{title:'PowerPyx · 100% Checklist',url:'https://www.powerpyx.com/gta-6-100-completion-checklist-guide/'},
 trophy:{title:'PowerPyx · Trophy Guide',url:'https://www.powerpyx.com/gta-6-grand-theft-auto-vi-trophy-guide-roadmap/'},
 town:{title:'GTA Town · Catalogue and data',url:'https://gtatown.com/creators/data'},
 home:{title:'GTA Town · Catalogue overview',url:'https://gtatown.com/'},
 clothes:{title:'GTA Town · Clothing',url:'https://gtatown.com/style/clothes'},
 music:{title:'GTA Town · Radio catalogue',url:'https://gtatown.com/more/radio'},
 story:{title:'GameMapa · Mission tracker',url:'https://gamemapa.com/en/gta-6/guides/gta-6-missions-list-walkthrough/'},
};
// [id,label,count,source,scope,status?]. Documented = in-game menu count as reported by a guide.
// Catalogue figures are source snapshots, not confirmed exhaustive totals. Estimated = conflicting criteria.
const documented=(rows,source='progress')=>rows.map(([id,label,count,scope])=>({id,label,count,scope,source,status:'documented'}));
const catalogue=(rows,source='home')=>rows.map(([id,label,count,scope])=>({id,label,count,scope,source,status:'catalogue'}));
const estimate=(id,label,count,source,scope)=>({id,label,count,source,scope,status:'estimated'});
const sorted=rows=>[...rows].sort((a,b)=>b.count-a.count||a.label.localeCompare(b.label));
export const headlineStatistics=sorted([
 ...catalogue([['map','Map locations',7389,'Mapped pins; not unique buildings.'],['characters','Characters',146,'Published profiles; not every NPC.']]),
 ...catalogue([['clothes','Clothing items',1467,'Catalogue pieces.']],'clothes'),
 ...catalogue([['songs','Soundtrack songs',907,'Songs in this source catalogue; other lists use different scopes.']],'music'),
 ...documented([['vehicles','Vehicles',557,'277 base models + 280 Standout variants.'],['cards','Collectible cards',480,'18 sets.'],['stunts','Stunts',397,'Four stunt types.'],['animals','Animals',255,'Progress entries.'],['weapons','Weapons',196,'66 standard + 130 variants.'],['challenges','Challenges',80,'Full list, not completion threshold.'],['cheats','Cheats',61,'In-game post-story list.']]),
 estimate('missions','Story missions & tasks',135,'story','One list counts 109 main and 26 optional entries; other guides count differently.'),
 ...documented([['trophies','Trophies',55,'PS5 single-player, including platinum.']],'trophy'),
]);
export const statisticsGroups=[
 {title:'Vehicles & equipment',rows:sorted(documented([
 ['standout','Standout vehicles',280,'Included in vehicles.'],['basevehicles','Base vehicle models',277,'Included in vehicles.'],['cars','Base cars',157,'Nine car classes.'],['weaponvariants','Weapon variants',130,'Included in weapons.'],['standard','Standard issue weapons',66,'Included in weapons.'],['guns','Firearms',53,'Standard issue.'],['service','Service vehicles',47,'Base models.'],['bikes','Bikes',29,'Base models.'],['watercraft','Watercraft',28,'Base models.'],['aircraft','Aircraft',16,'Base models.'],['equipment','Equipment',12,'Progress entries.'],['melee','Melee weapons',9,'Standard issue.'],['supercars','Supercars',9,'Base cars.'],['explosives','Explosives',4,'Standard issue.']
 ]))},
 {title:'Collectibles & exploration',rows:sorted([
 ...documented([['flamingos','Cocaine Flamingos',125,'Collection entries.'],['streetart','Ahol Street Art',112,'Collection entries.'],['waink','WAiNK scans',108,'Five types.'],['styles','Discovered styles',79,'45 magazine styles and 34 watches.'],['watches','Luxury watches',34,'Included in styles.'],['underwater','Underwater discoveries',33,'Collection entries.'],['books','Magazines, books & comics',27,'Excludes book swaps.'],['cardsets','Collectible card sets',18,'480 individual cards.'],['meditation','Meditation sessions',18,'Character-specific sessions.'],['legendary','Unique Snapmatic animals',9,'Legendary animals.'],['kenton','Kenton treasure sets',7,'Questline sets.'],['bookswaps','Book swaps',7,'Separate from books.'],['murals','1010 murals',5,'Collection entries.'],['wyman','Wyman cars',5,'Ultimate Edition exclusive.'],['playlists','Unique playlists',2,'Collection entries.']]),
 ...catalogue([['stashes','Hidden stashes',110,'Mapped by GTA Town.'],['secrets','Easter eggs',84,'Catalogue snapshot.'],['sets','Collectible sets catalogued',20,'GTA Town grouping.'],['collectiblepins','Collectible map pins',1895,'GTA Town collectible tracker.']])
 ])},
 {title:'Activities & story',rows:sorted([
 ...documented([['bridge','Bridge flights',202,'Included in stunts.'],['jumps','Stunt jumps',130,'Included in stunts.'],['hoops','Basketball hoops',100,'Activity locations.'],['drone','Drone time trials',42,'14 sites.'],['shooting','Shooting range gold medals',42,'14 challenges.'],['races','Unique races',40,'Six groups.'],['knife','Knife flights',40,'Included in stunts.'],['gangops','Gang operations',39,'Nine gangs.'],['basejump','BASE jumps',25,'Included in stunts.'],['targets','Bret target decks',15,'Hunting activities.'],['droneplaces','Drone race locations',14,'42 trials.'],['shootingchallenges','Shooting challenges',14,'42 medals.'],['racechallenges','Race challenges',13,'Gold medals.'],['contacts','Story contacts',10,'Progress contacts.'],['gangs','Gangs',9,'Progress groups.'],['pool','Pool opponents',7,'Activity entries.'],['racegroups','Race groups',6,'40 races.'],['golf','Golf courses',5,'Includes mini golf.'],['arcade','Playable video games',4,'Arcade and home games.']]),
 ...catalogue([['mainmissions','Main missions catalogued',92,'GTA Town mission grouping.'],['side','Side missions catalogued',76,'May overlap other lists.'],['encounters','Encounters catalogued',45,'GTA Town catalogue.']]),
 ...documented([['completion','100% completion requirements',35,'Checklist lines.']],'completion'),
 ])},
 {title:'World, shops & media',rows:sorted([
 ...catalogue([['namedplaces','Named location records',3159,'GTA Town downloadable location dataset.'],['pickuppins','Collectible and pickup records',4022,'GTA Town downloadable dataset.']],'town'),
 ...catalogue([['shops','Shops catalogued',474,'GTA Town shop index.'],['freecars','Free vehicle spawns',441,'Mapped spawns; not vehicle models.'],['fashionbrands','Fashion labels',51,'GTA Town clothing brands.'],['fashionstores','Style stores catalogued',50,'GTA Town style catalogue.']]),
 ...catalogue([['radio','Radio stations catalogued',20,'Source grouping; other lists include hidden stations.'],['podcasts','Podcasts catalogued',5,'GTA Town radio catalogue.']],'music'),
 ...documented([['bars','Bars',122,'Published store list.'],['streetfood','Street food vendors',118,'Published store list.'],['cafes','Cafes & takeout',87,'Published store list.'],['convenience','Convenience stores',72,'Published store list.'],['clothingstores','Clothing stores',67,'Published store list.'],['gas','Gas stations',57,'Published store list.'],['train','Train stations',25,'Published store list.'],['ammu','Ammu-Nation stores',24,'Published store list.'],['sprays','Pay n Spray',19,'Published store list.'],['salons','Hair & beauty salons',18,'Published store list.'],['footwear','Footwear stores',17,'Published store list.'],['electronics','Electronics stores',15,'Published store list.'],['modshops','Mod shops',14,'Published store list.'],['liquor','Liquor stores',14,'Published store list.'],['garages','Garages',13,'Published store list.'],['tattoo','Tattoo studios',11,'Published store list.'],['carwash','Car washes',6,'Published store list.'],['ferry','Ferry terminals',2,'Published store list.']]).map(row=>({...row,status:'catalogue'})),
 ])},
 {title:'Wildlife & trophies',rows:sorted([
 ...documented([['hunting','Hunting animals',61,'Animal entries.'],['birds','Birds',60,'Animal entries.'],['fish','Fish',35,'Animal entries.'],['pets','Cats & dogs',34,'Animal entries.'],['otheranimals','Other animals',23,'Animal entries.'],['mammals','Mammals',18,'Animal entries.'],['aquatic','Aquatic animals',18,'Animal entries.'],['reptiles','Reptiles & amphibians',6,'Animal entries.']]),
 ...documented([['bronze','Bronze trophies',46,'Included in trophies.'],['silver','Silver trophies',6,'Included in trophies.'],['gold','Gold trophies',2,'Included in trophies.'],['platinum','Platinum trophy',1,'Included in trophies.']],'trophy')
 ])},
];
export const allStatistics=[...headlineStatistics,...statisticsGroups.flatMap(g=>g.rows)];
export const formatStatistic=count=>new Intl.NumberFormat('en-US').format(count);
