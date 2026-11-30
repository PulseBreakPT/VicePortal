import { sectionById } from '../../data/sections';
export const rootOf = section => {let root=section;while(root?.parent)root=sectionById[root.parent];return root;};
