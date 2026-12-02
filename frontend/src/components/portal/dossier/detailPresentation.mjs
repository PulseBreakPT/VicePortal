// Display taxonomy only. Catalogue routes, fields and source ownership are unchanged.
const templates = {
 Vehicle:'vehicle', Weapon:'weapon', Character:'character', Organization:'faction',
 Faction:'faction', Gang:'faction', Animal:'wildlife', Property:'property',
 Region:'place', Location:'place', Mission:'mission', Activity:'activity',
 'Race programme':'activity', 'Radio station':'radio', Song:'radio',
 Image:'media', Artwork:'media', Video:'media', 'Vehicle spotlight':'media',
 Guide:'guide', Story:'guide',
};
export function detailTemplate(item){
 return Object.hasOwn(templates,item.kind)?templates[item.kind]:'reference';
}
export function sectionDisplay(section){
 if(section.mode==='performance'||section.mode==='overview')return section.mode;
 if(section.mode==='gallery')return 'media';
 if(/^(?:tracklist|recording|radio-appearances)$/.test(section.id.replace(/^record-/,'')))return 'tracklist';
 if(/^record-(?:relationships|affiliations|organization-profile|story-appearances)$/.test(section.id))return 'relationships';
 if(/^record-(?:locations?|geography|map-reference|spawn-locations|habitat)$/.test(section.id))return 'map';
 if(/^record-(?:acquisition|pricing|how-to-get-it|requirements|entry-requirements|stores-and-availability)$/.test(section.id))return 'acquisition';
 return 'fields';
}
