import {entries} from './portal';
import {sections} from './sections';
import {createCatalogueIndex} from './catalogueOwnership.mjs';
export const catalogueIndex=createCatalogueIndex(entries,sections);
