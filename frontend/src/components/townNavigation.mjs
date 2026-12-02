// Canonical Vice Atlas destinations, grouped visually like the reference masthead.
export const townLinks={
 '/map':[['Locations','/locations'],['Properties','/properties'],['Activities','/activities'],['Wildlife','/animals'],['Secrets','/archive/secrets']],
 '/progress':[['Checklist','/progress?view=tab&scope=progress/checklist'],['Collectibles','/collectibles'],['Trophies','/trophies'],['Challenges','/challenges'],['Saved atlas','/progress?view=tab&scope=saved']],
 '/guides/clothing':[['Vice Fits','/guides/fits'],['Brands','/brands'],['Stores & services','/archive/stores-services'],['Nightlife','/nightlife']],
 '/vehicles':[['Vehicles','/vehicles'],['Weapons','/weapons'],['Vehicle rankings','/vehicles/rankings'],['Compare vehicles','/compare'],['Compare weapons','/weapons/compare'],['Equipment','/archive/equipment']],
 '/guides':[['Missions','/missions'],['Characters','/characters'],['Cheats','/guides/cheats'],['Money','/guides/money'],['Mechanics','/mechanics'],['News','/news']],
};
export const townPathGroup=(path)=>{
 const exact=Object.keys(townLinks).find(key=>key===path);
 if(exact)return exact;
 for(const [key,links] of Object.entries(townLinks)){
  if(links.some(([,href])=>{const target=href.split('?')[0];return target!=='/progress'&&(path===target||path.startsWith(target+'/'));}))return key;
 }
 if(path.startsWith('/guides/'))return '/guides';
 return null;
};
