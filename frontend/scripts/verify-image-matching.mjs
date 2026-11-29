import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {sectionMedia,resolveSectionImages,resolveRecordImages,neutralArtwork,imageAudit} from '../src/data/imageMatching.mjs';
import {masterSections} from '../src/data/masterArchive.mjs';
const seed={id:'a',title:'Example',kind:'Vehicle',type:'bicycle',category:'Bikes',image:'https://example.com/a.webp',source:'https://example.com/a',imageSource:'Reviewed reference',collections:['vehicles/motorcycles']};
const car={...seed,id:'b',title:'Other',type:'car',image:'https://example.com/b.webp',collections:['vehicles/sedans']};
const result=resolveSectionImages([{id:'vehicles/bicycles'},{id:'vehicles/sedans'},{id:'vehicles/military'},{id:'television'},{id:'collectibles'}],[seed,car]);
assert.equal(result[0].image,seed.image);assert.equal(result[1].image,car.image);
assert.equal(result[2].imageEvidence,'illustration');assert.equal(result[3].imageEvidence,'illustration');
assert.notEqual(result[3].image,result[4].image);
assert.ok(masterSections.every(s=>s.imageEvidence&&s.imageFallback));
assert.ok(masterSections.length>=520);
assert.ok(masterSections.filter(s=>s.id.startsWith('archive/')).every(s=>s.image!=='/images/leonida_keys_01.webp'||s.id==='archive/world/islands'));
const records=resolveRecordImages([seed,{...seed,id:'c',title:'Wrong model'},{...car,placeholderImage:true},{id:'trailer-1',kind:'Video',image:'/images/rs-trailer2.webp'}]);
assert.ok(records.every(e=>e.placeholderImage));
assert.equal(resolveRecordImages([seed])[0].image,seed.image);
assert.notEqual(neutralArtwork('television'),neutralArtwork('properties'));
assert.equal(imageAudit(result,records).recordEvidence.placeholder,4);
const mainDestinations=['map','story','progress','garage','guides','news'];
for(const id of mainDestinations){
 const media=sectionMedia({id});
 assert.equal(media.imageEvidence,'representative',id+' must have a photographic navigation cover');
 assert.match(media.image,/^\/images\/[a-z0-9_-]+\.webp$/i);
 const bytes=await readFile(new URL('../public'+media.image,import.meta.url));
 assert.equal(bytes.subarray(0,4).toString(),'RIFF',id+' missing WebP');
 assert.equal(bytes.subarray(8,12).toString(),'WEBP',id+' invalid image file');
}
assert.equal(new Set(mainDestinations.map(id=>sectionMedia({id}).image)).size,6,'Main navigation photographs should be distinct');
console.log('Universal image matching checks passed.');

// Reviewed editorial covers must be photographic references with specific subjects and provenance.
const reviewedIds=['activities','animals','radio','mechanics/wanted','vehicles/customisation','vehicles/boats','vehicles/aircraft','properties','guides/fits','guides/money','gangs','nightlife','archive/activities/gyms','archive/appearance/tattoos'];
const reviewedMedia=reviewedIds.map(id=>sectionMedia({id}));
for(const item of reviewedMedia){assert.equal(item.imageEvidence,'representative');assert.match(item.image,/^https:\/\//);assert.match(item.imageSourceUrl,/^https:\/\//);assert.ok(item.imageSubject&&item.imageFallback);}
assert.equal(new Set(reviewedMedia.map(item=>item.image)).size,reviewedIds.length,'Unrelated reviewed categories cannot share photos');

// Regression: a curated bicycle cover is only used when no exact vehicle is available.
const bikeCover=sectionMedia({id:'vehicles/bicycles'});
assert.equal(bikeCover.imageEvidence,'representative');
assert.ok(bikeCover.imageSubject&&bikeCover.imageSourceUrl);
assert.notEqual(bikeCover.image,seed.image);
assert.equal(sectionMedia({id:'vehicles/bicycles'},[seed]).image,seed.image);
assert.equal(sectionMedia({id:'archive/vehicles/bicycles'},[seed]).image,seed.image);
