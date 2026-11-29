// Image evidence is independent of factual record data. Never present
// illustrative artwork as an entity screenshot.
const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const photos={
 experience:'rs-launch',explore:'vice_city_11',map:'vice_city_11',regions:'rs-leonida',locations:'vice_city_11',activities:'vice_city_05',
 story:'jason_and_lucia_01',characters:'jason_and_lucia_02','characters/protagonists':'jason_and_lucia_01','characters/supporting':'cal_hampton_01',
 missions:'story-preview','missions/main':'jason_and_lucia_01','story/timeline':'jason_and_lucia_01',
 // Navigation covers are editorial GTA VI scenes, not evidence of achievements,
 // guides or news events. Keep photographic covers on all six main destinations.
 progress:'vice_city_12',guides:'guides-preview',news:'news-preview',
 garage:'garage-preview',vehicles:'vice_city_24','vehicles/off-road':'garage-preview','vehicles/super':'car-thrax','vehicles/sports':'car-comet','vehicles/muscle':'car-gauntlet','vehicles/motorcycles':'bike-carbon',
 weapons:'weapon-556','weapons/handguns':'weapon-38','weapons/assault-rifles':'weapon-556','weapons/shotguns':'weapon-az1200','weapons/melee':'weapon-bat',
 'guides/fits':'lucia_caminos_01','guides/clothing':'lucia_caminos_01','mechanics/driving':'vice_city_24',
 nightlife:'vice_city_06',media:'rs-media',screenshots:'rs-screens',videos:'rs-trailer2',artwork:'rs-poster-2',wallpapers:'rs-poster-2',covers:'rs-poster-2',game:'rs-poster-2','game/editions':'rs-poster-2','news/announcements':'rs-trailer2','game/development':'rs-trailer2',
 'archive/world/regions':'rs-leonida','archive/world/cities':'vice_city_11','archive/world/islands':'leonida_keys_01','archive/world/wetlands':'grassrivers_03','archive/world/beaches':'vice_city_05','archive/world/mountains':'mount_kalaga_national_park_postcard',
 'archive/characters/protagonists':'jason_and_lucia_01','archive/characters/supporting-characters':'cal_hampton_01','archive/weapons/pistols':'weapon-1922','archive/weapons/revolvers':'weapon-38','archive/weapons/assault-rifles':'weapon-556','archive/weapons/shotguns':'weapon-az1200','archive/weapons/melee':'weapon-bat'
};
// Reviewed editorial category covers, with per-image provenance. Aliases share only a related subject.
const reviewedCovers={
  "activities": {
    "image": "https://leonidaexplorer.com/assets/images/screenshots/Places/Mount%20Kalaga%20National%20Park/Mount_Kalaga_National_Park_06.jpg",
    "imageSubject": "Kayaking in Mount Kalaga",
    "imageSourceUrl": "https://leonidaexplorer.com/",
    "local": "mount_kalaga_national_park_01"
  },
  "archive/activities": {
    "image": "https://leonidaexplorer.com/assets/images/screenshots/Places/Mount%20Kalaga%20National%20Park/Mount_Kalaga_National_Park_06.jpg",
    "imageSubject": "Kayaking in Mount Kalaga",
    "imageSourceUrl": "https://leonidaexplorer.com/",
    "local": "mount_kalaga_national_park_01"
  },
  "animals": {
    "image": "https://images.cgames.de/images/gamestar/290/gta-6-alligatoren-in-vice-city_6397982.jpg",
    "imageSubject": "GTA VI alligator",
    "imageSourceUrl": "https://www.gamestar.de/artikel/gta-6-alle-tiere%2C3446455.html"
  },
  "archive/wildlife": {
    "image": "https://images.cgames.de/images/gamestar/290/gta-6-alligatoren-in-vice-city_6397982.jpg",
    "imageSubject": "GTA VI alligator",
    "imageSourceUrl": "https://www.gamestar.de/artikel/gta-6-alle-tiere%2C3446455.html"
  },
  "archive/wildlife/reptiles": {
    "image": "https://images.cgames.de/images/gamestar/290/gta-6-alligatoren-in-vice-city_6397982.jpg",
    "imageSubject": "GTA VI alligator",
    "imageSourceUrl": "https://www.gamestar.de/artikel/gta-6-alle-tiere%2C3446455.html"
  },
  "radio": {
    "image": "https://media.gtaboom.com/media/images/e1/07/Real-Dimez-2.jpg",
    "imageSubject": "Real Dimez recording music (editorial music cover)",
    "imageSourceUrl": "https://www.gtaboom.com/real-dimez-6616",
    "local": "real_dimez_01"
  },
  "characters/media-radio": {
    "image": "https://media.gtaboom.com/media/images/e1/07/Real-Dimez-2.jpg",
    "imageSubject": "Real Dimez recording music (editorial music cover)",
    "imageSourceUrl": "https://www.gtaboom.com/real-dimez-6616",
    "local": "real_dimez_01"
  },
  "archive/music": {
    "image": "https://media.gtaboom.com/media/images/e1/07/Real-Dimez-2.jpg",
    "imageSubject": "Real Dimez recording music (editorial music cover)",
    "imageSourceUrl": "https://www.gtaboom.com/real-dimez-6616",
    "local": "real_dimez_01"
  },
  "mechanics/wanted": {
    "image": "https://images.gamersyde.com/image_grand_theft_auto_vi-45515-5436_0009.jpg",
    "imageSubject": "Police pursuit in Grassrivers",
    "imageSourceUrl": "https://www.gamersyde.com/news_new_gta_vi_trailer-23967_en.html"
  },
  "archive/organizations/police-departments": {
    "image": "https://images.gamersyde.com/image_grand_theft_auto_vi-45515-5436_0009.jpg",
    "imageSubject": "Police pursuit in Grassrivers",
    "imageSourceUrl": "https://www.gamersyde.com/news_new_gta_vi_trailer-23967_en.html"
  },
  "vehicles/customisation": {
    "image": "https://www.igrandtheftauto.com/content/images/ultimate-edition-rideout-customs-03.jpg?etag=6a3e6caa",
    "imageSubject": "Rideout Customs workshop",
    "imageSourceUrl": "https://www.igrandtheftauto.com/gta6/images/ultimate-edition-rideout-customs-03",
    "local": "garage-preview"
  },
  "archive/vehicles/customization": {
    "image": "https://www.igrandtheftauto.com/content/images/ultimate-edition-rideout-customs-03.jpg?etag=6a3e6caa",
    "imageSubject": "Rideout Customs workshop",
    "imageSourceUrl": "https://www.igrandtheftauto.com/gta6/images/ultimate-edition-rideout-customs-03",
    "local": "garage-preview"
  },
  "archive/stores-services/mod-shops": {
    "image": "https://www.igrandtheftauto.com/content/images/ultimate-edition-rideout-customs-03.jpg?etag=6a3e6caa",
    "imageSubject": "Rideout Customs workshop",
    "imageSourceUrl": "https://www.igrandtheftauto.com/gta6/images/ultimate-edition-rideout-customs-03",
    "local": "garage-preview"
  },
  "vehicles/boats": {
    "image": "https://pbs.twimg.com/media/HMPBpfoWgAAG4lc.jpg",
    "imageSubject": "Shitzu Squalo speedboat",
    "imageSourceUrl": "https://x.com/GTAWikiOfficial/status/2072713175242256544",
    "local": "leonida_keys_01"
  },
  "archive/vehicles/watercraft": {
    "image": "https://pbs.twimg.com/media/HMPBpfoWgAAG4lc.jpg",
    "imageSubject": "Shitzu Squalo speedboat",
    "imageSourceUrl": "https://x.com/GTAWikiOfficial/status/2072713175242256544",
    "local": "leonida_keys_01"
  },
  "vehicles/aircraft": {
    "image": "https://resizer.ladbiblegroup.com/unsafe/rs%3Afit%3A3840%3A0%3A0%3A0/g%3Asm/q%3A70/aHR0cHM6Ly9ldS1pbWFnZXMuY29udGVudHN0YWNrLmNvbS92My9hc3NldHMvYmx0YjVkOTI3NTdhYzFlZTA0NS9ibHRkNWQ2MmRiMDQ4NzhiYmE0LzY4MjIwMGY3NWEyMWRhODEzZjdlYWNkNi9ndGEtNi1sZW9uaWRhLWtleXMuanBlZw.webp",
    "imageSubject": "Seaplane above Leonida Keys",
    "imageSourceUrl": "https://www.uniladtech.com/gaming/gta-6-fans-spot-game-changing-upgrade-475174-20250512",
    "local": "leonida_keys_01"
  },
  "archive/vehicles/aircraft": {
    "image": "https://resizer.ladbiblegroup.com/unsafe/rs%3Afit%3A3840%3A0%3A0%3A0/g%3Asm/q%3A70/aHR0cHM6Ly9ldS1pbWFnZXMuY29udGVudHN0YWNrLmNvbS92My9hc3NldHMvYmx0YjVkOTI3NTdhYzFlZTA0NS9ibHRkNWQ2MmRiMDQ4NzhiYmE0LzY4MjIwMGY3NWEyMWRhODEzZjdlYWNkNi9ndGEtNi1sZW9uaWRhLWtleXMuanBlZw.webp",
    "imageSubject": "Seaplane above Leonida Keys",
    "imageSourceUrl": "https://www.uniladtech.com/gaming/gta-6-fans-spot-game-changing-upgrade-475174-20250512",
    "local": "leonida_keys_01"
  },
  "properties": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_SAFEHOUSE_VEHICLES_01.0wv6pw3t-mky3.jpg",
    "imageSubject": "Jason's safehouse vehicles",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots"
  },
  "archive/real-estate": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_SAFEHOUSE_VEHICLES_01.0wv6pw3t-mky3.jpg",
    "imageSubject": "Jason's safehouse vehicles",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots"
  },
  "archive/real-estate/safehouses": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_SAFEHOUSE_VEHICLES_01.0wv6pw3t-mky3.jpg",
    "imageSubject": "Jason's safehouse vehicles",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots"
  },
  "archive/real-estate/garages": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_RIDEOUT_CUSTOMS_02.0u9jg4xxbm_yd.jpg",
    "imageSubject": "Rideout Customs garage (workshop editorial cover)",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots"
  },
  "archive/activities/leisure": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/Mount_Kalaga_National_Park_06.166ouq5pjd7h0.jpg",
    "imageSubject": "Mount Kalaga kayak activity",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots"
  },
  "weapons/customisation": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_WEAPON_VARIANTS_01.12licq0_o7mb5.jpg",
    "imageSubject": "Personalized weapon variants",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots"
  },
  "archive/weapons/weapon-variants": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_WEAPON_VARIANTS_01.12licq0_o7mb5.jpg",
    "imageSubject": "Personalized weapon variants",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots"
  },
  "archive/weapons/weapon-skins": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_WEAPON_VARIANTS_01.12licq0_o7mb5.jpg",
    "imageSubject": "Personalized weapon variants",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots"
  },
  "guides/fits": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_STOCK_305_01.0vuq0m5_1j-17.jpg",
    "imageSubject": "Stock 305 clothing store",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots",
    "local": "lucia_caminos_01"
  },
  "archive/fashion": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_STOCK_305_01.0vuq0m5_1j-17.jpg",
    "imageSubject": "Stock 305 clothing store",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots",
    "local": "lucia_caminos_01"
  },
  "archive/stores-services/clothing-stores": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_STOCK_305_01.0vuq0m5_1j-17.jpg",
    "imageSubject": "Stock 305 clothing store",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots",
    "local": "lucia_caminos_01"
  },
  "guides/clothing": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_SARAS_SALON_01.0gn7dwlvcgz17.jpg",
    "imageSubject": "Sara's Unisex Salon",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots",
    "local": "lucia_caminos_01"
  },
  "archive/appearance": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_SARAS_SALON_01.0gn7dwlvcgz17.jpg",
    "imageSubject": "Sara's Unisex Salon",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots",
    "local": "lucia_caminos_01"
  },
  "archive/stores-services/beauty-salons": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_SARAS_SALON_01.0gn7dwlvcgz17.jpg",
    "imageSubject": "Sara's Unisex Salon",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots",
    "local": "lucia_caminos_01"
  },
  "archive/appearance/tattoos": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_ELECTRIC_FANG_01.04tsytu7qp2b-.jpg",
    "imageSubject": "Electric Fang Tattoo",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots"
  },
  "archive/stores-services/tattoo-studios": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_ELECTRIC_FANG_01.04tsytu7qp2b-.jpg",
    "imageSubject": "Electric Fang Tattoo",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots"
  },
  "vehicles/off-road": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_VAPID_BUGGY_01.0jxfiql~371ik.jpg",
    "imageSubject": "Vapid Dominator Buggy",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots",
    "local": "garage-preview"
  },
  "archive/vehicles/off-road": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_VAPID_BUGGY_01.0jxfiql~371ik.jpg",
    "imageSubject": "Vapid Dominator Buggy",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots",
    "local": "garage-preview"
  },
  "archive/equipment": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_GOODTIME_GEAR_01.0t7de8dow381q.jpg",
    "imageSubject": "Goodtime Gear",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots"
  },
  "archive/stores-services": {
    "image": "https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_PTT_STORE_01.0seuocb~7b1-q.jpg",
    "imageSubject": "PTT YOUNGIN$ store",
    "imageSourceUrl": "https://www.rockstargames.com/VI/media/screenshots"
  },
  "archive/activities/diving": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Leonida_Keys_07.0z9tb69ssp4rq-768x432.avif",
    "imageSubject": "Reef diving in Leonida Keys",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  },
  "archive/world/underwater-locations": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Leonida_Keys_07.0z9tb69ssp4rq-768x432.avif",
    "imageSubject": "Reef diving in Leonida Keys",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  },
  "archive/wildlife/marine-wildlife": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Leonida_Keys_07.0z9tb69ssp4rq-768x432.avif",
    "imageSubject": "Reef diving in Leonida Keys",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  },
  "archive/activities/gyms": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Jason_Duval_15.0oze53sounjp2-768x432.avif",
    "imageSubject": "Jason lifting weights",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  },
  "archive/criminal-underworld/store-robberies": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Jason_and_Lucia_15.0m-_zbmcy2zr-768x432.avif",
    "imageSubject": "Convenience store robbery",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  },
  "archive/story/heists": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Jason_and_Lucia_15.0m-_zbmcy2zr-768x432.avif",
    "imageSubject": "Convenience store robbery",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  },
  "archive/stores-services/gas-stations": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Vice_City_22.0-9jlb822ng-768x432.avif",
    "imageSubject": "Vice City gas station",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  },
  "archive/wildlife/dogs": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Vice_City_19.01ow62.xq_.64i-768x432.avif",
    "imageSubject": "Pit bull in Vice City",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  },
  "guides/money": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Vice_City_18.001ebutl6h-9w-768x432.avif",
    "imageSubject": "Vice City character with cash",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  },
  "archive/economy": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Vice_City_18.001ebutl6h-9w-768x432.avif",
    "imageSubject": "Vice City character with cash",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  },
  "archive/economy/cash": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Vice_City_18.001ebutl6h-9w-768x432.avif",
    "imageSubject": "Vice City character with cash",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  },
  "gangs": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Vice_City_21.0m5vh15h178-e-768x432.avif",
    "imageSubject": "Vice City gang crew",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  },
  "archive/organizations/gangs": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Vice_City_21.0m5vh15h178-e-768x432.avif",
    "imageSubject": "Vice City gang crew",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  },
  "archive/criminal-underworld": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Vice_City_21.0m5vh15h178-e-768x432.avif",
    "imageSubject": "Vice City gang crew",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  },
  "nightlife": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Vice_City_13.0iq8ff474tsdx-768x432.avif",
    "imageSubject": "Vice City nightclub",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/",
    "local": "vice_city_06"
  },
  "archive/nightlife-food": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Vice_City_13.0iq8ff474tsdx-768x432.avif",
    "imageSubject": "Vice City nightclub",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/",
    "local": "vice_city_06"
  },
  "archive/nightlife-food/nightclubs": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Vice_City_13.0iq8ff474tsdx-768x432.avif",
    "imageSubject": "Vice City nightclub",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/",
    "local": "vice_city_06"
  },
  "mechanics/driving": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Jason_Duval_19.0r7a1q04n5.7m-768x432.avif",
    "imageSubject": "Jason behind the wheel",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/",
    "local": "vice_city_24"
  },
  "vehicles/service": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Vice_City_17.0er79m2u3nygs-768x432.avif",
    "imageSubject": "Vice City police canal pursuit",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  },
  "archive/vehicles/emergency": {
    "image": "https://gtapoint.com/wp-content/uploads/2026/11/Vice_City_17.0er79m2u3nygs-768x432.avif",
    "imageSubject": "Vice City police canal pursuit",
    "imageSourceUrl": "https://gtapoint.com/gta-6-screenshots/"
  }
};
const icons={
 vehicle:'M-70 15h140l-12-38-25-15h-66l-25 15z M-48 15v20m96-20v20 M-45-4h90',
 cycle:'M-52 28a25 25 0 1 0 0-50a25 25 0 1 0 0 50 M52 28a25 25 0 1 0 0-50a25 25 0 1 0 0 50 M-52 3l29-48 30 48h-59l25-38 79 38-23-50h18',
 place:'M-64 12L0-44 64 12 M-44-2v56h88V-2 M-13 54V17h26v37',
 person:'M0-12a25 25 0 1 0 0-50a25 25 0 1 0 0 50 M-55 59v-10a55 55 0 0 1 110 0v10',
 media:'M-64-42h128v84H-64z M-16-22l38 22-38 22z',
 audio:'M-64 14v-28 M-42 34v-68 M-21 52v-104 M0 20v-40 M21 52v-104 M42 34v-68 M64 14v-28',
 progress:'M-58-42h116v84H-58z M-35-16l12 12 20-23 M-35 16l12 12 20-23 M15-12h25 M15 20h25',
 trophy:'M-32-48h64v34a32 32 0 0 1-64 0z M-32-36h-28v12a28 28 0 0 0 28 28 M32-36h28v12A28 28 0 0 1 32 4 M0 18v34 M-30 52h60',
 code:'M-27-36L-66 0l39 36 M27-36L66 0 27 36 M10-54L-10 54',
 money:'M-62-35h124v70H-62z M0-24a24 24 0 1 0 0 48a24 24 0 1 0 0-48 M-46 0h8 M38 0h8',
 fashion:'M-25-43l25 15 25-15 45 29-20 27-22-12v57h-56V1l-22 12-20-27z',
 world:'M-70 42l42-69 26 40 33-61 39 90z M-70 42h140',
 archive:'M-58-45h116v94H-58z M-58-20h116 M-31 6h62 M-31 26h45'
};
function iconFor(p){
 if(/bicycl|cycling/.test(p))return 'cycle';
 if(/vehicle|garage|racing|transport|driving/.test(p))return 'vehicle';
 if(/properties|real-estate|architecture|stores-services/.test(p))return 'place';
 if(/characters|organizations|gangs|appearance/.test(p))return 'person';
 if(/radio|music|podcast/.test(p))return 'audio';
 if(/television|culture|video|media|screenshots/.test(p))return 'media';
 if(/troph|achievement/.test(p))return 'trophy';
 if(/progress|saved|collection|challenge/.test(p))return 'progress';
 if(/cheat|controls|digital/.test(p))return 'code';
 if(/economy|money|price/.test(p))return 'money';
 if(/fashion|clothing|fits/.test(p))return 'fashion';
 if(/world|region|wildlife|environment|explore|location|map/.test(p))return 'world';
 return 'archive';
}
export function neutralArtwork(id){
 const key=norm(id)||'archive';let h=2166136261;
 for(const c of key){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}
 const hue=215+(h>>>0)%75,accent=320+(h>>>8)%30;
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750"><defs><linearGradient id="b" x2="1" y2="1"><stop stop-color="hsl('+hue+',33%,24%)"/><stop offset="1" stop-color="#111222"/></linearGradient><radialGradient id="g"><stop stop-color="hsl('+accent+',60%,55%)" stop-opacity=".22"/><stop offset="1" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="750" fill="url(#b)"/><ellipse cx="820" cy="210" rx="520" ry="420" fill="url(#g)"/><g transform="translate(600 330)" fill="none" stroke="#fff0d6" stroke-linecap="round" stroke-linejoin="round"><circle r="145" stroke-opacity=".13" stroke-width="2"/><circle r="115" stroke-opacity=".13" stroke-width="2"/><path d="'+icons[iconFor(key)]+'" stroke-width="5" stroke-opacity=".8"/></g><path d="M0 620 Q600 450 1200 620V750H0Z" fill="#111222" opacity=".22"/><!-- '+key+' --></svg>';
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
const isPlaceholder=e=>!e?.image||e.placeholderImage||/placeholder\.svg(?:$|\?)/i.test(e.image)||e.image.startsWith('data:');
const exactRef=e=>!isPlaceholder(e)&&!e.spoiler&&!e.contextualImage&&!e.sharedPortrait&&Boolean(e.imageSource)&&(/^https:\/\//.test(e.image)||e.image.startsWith('/images/'));
const aliases={'supercars':'super','sports-cars':'sports','muscle-cars':'muscle','coupes':'coupes','sedans':'sedans','suvs':'suvs','off-road':'off-road','motorcycles':'motorcycles','bicycles':'bicycles','aircraft':'aircraft','watercraft':'boats','military':'military','emergency':'service','standout-vehicles':'standout'};
function vehicleMatches(e,id){
 const parts=id.split('/'),name=parts.at(-1),category=norm(e.category),type=norm(e.type);
 if(name==='bicycles')return type==='bicycle';
 if(name==='motorcycles')return type==='motorcycle';
 if(name==='military')return type==='military'||category==='military';
 if(name==='aircraft')return ['plane','helicopter','aircraft'].includes(type);
 if(['boats','watercraft'].includes(name))return type==='boat';
 if(name==='commercial')return e.collections?.includes('vehicles/commercial');
 if(parts[0]==='archive'){
  if(name==='cars')return type==='car';
  if(name==='pickups')return category==='pickups';
  if(name==='vans')return category==='vans';
  if(name==='trucks')return type==='truck'||category==='trucks';
  if(['industrial','utility'].includes(name))return category===name||category===name+'-vehicles';
  if(!aliases[name])return false;
 }
 return e.collections?.includes('vehicles/'+(aliases[name]||name));
}
export function sectionMedia(section,vehicles=[],used=new Set()){
 const id=section.id;
 const reviewed=reviewedCovers[id];
 if(reviewed){const {local,...media}=reviewed;return {...media,imageFallback:local?'/images/'+local+'.webp':neutralArtwork(id),imageEvidence:'representative',imageSource:'GTA VI · credited editorial screenshot'};}
 if(/^(?:archive\/)?vehicles\/[^/]+$/.test(id)){
  const candidate=vehicles.filter(e=>e.kind==='Vehicle'&&exactRef(e)&&vehicleMatches(e,id)&&!used.has(e.image)).sort((a,b)=>a.id.localeCompare(b.id))[0];
  if(candidate){used.add(candidate.image);return {image:candidate.image,imageFallback:neutralArtwork(id),imageEvidence:'representative',imageSource:candidate.imageSource,imageSourceUrl:candidate.relatedSources?.find(r=>r.label==='Vehicle image reference')?.url||candidate.source,imageSubject:candidate.title};}
 }
 const photo=photos[id];
 return photo?{image:'/images/'+photo+'.webp',imageFallback:neutralArtwork(id),imageEvidence:'representative',imageSource:'Existing credited GTA VI imagery'}:{image:neutralArtwork(id),imageFallback:neutralArtwork(id),imageEvidence:'illustration',imageSource:'Vice Atlas · illustrative artwork, not a game screenshot'};
}
export function resolveSectionImages(sections,vehicles=[]){
 const used=new Set();
 return sections.map(section=>({...section,...sectionMedia(section,vehicles,used)}));
}
const recordPlaceholder=e=>e.kind==='Vehicle'?'/images/vehicle-placeholder.svg':e.kind==='Character'?'/images/character-placeholder.svg':'/images/creator-data-placeholder.svg';
function safeRecord(e,reason){
 const fallback=recordPlaceholder(e);
 return {...e,image:fallback,imageFallback:fallback,placeholderImage:true,imageEvidence:'placeholder',imageMatchReason:reason,imageSource:undefined,imageSourceUrl:undefined};
}
export function resolveRecordImages(entries){
 const groups=new Map();
 for(const e of entries){
  if(isPlaceholder(e)||!['Vehicle','Weapon','Character'].includes(e.kind)||e.sharedPortrait||e.contextualImage)continue;
  const key=e.image.split('?')[0];if(!groups.has(key))groups.set(key,[]);groups.get(key).push(e);
 }
 const duplicates=new Set();
 for(const group of groups.values())if(new Set(group.map(e=>e.kind+'|'+norm(e.title))).size>1)for(const e of group)duplicates.add(e.id);
 return entries.map(e=>{
  if(isPlaceholder(e))return safeRecord(e,'No verified individual image');
  if(duplicates.has(e.id))return safeRecord(e,'Conflicting image identity; review required');
  if(['source-guide','atlas-privacy','trailer-1'].includes(e.id))return safeRecord(e,'Unrelated or wrong-trailer illustration removed');
  return {...e,imageFallback:recordPlaceholder(e),imageEvidence:e.sharedPortrait||e.contextualImage?'contextual':'reference'};
 });
}
export function imageAudit(sections,entries){
 const summarize=rows=>rows.reduce((m,r)=>(m[r.imageEvidence||'unclassified']=(m[r.imageEvidence||'unclassified']||0)+1,m),{});
 return {sections:sections.length,archiveSections:sections.filter(s=>s.id.startsWith('archive/')).length,sectionEvidence:summarize(sections),records:entries.length,recordEvidence:summarize(entries),unverifiedRecords:entries.filter(e=>e.placeholderImage).map(e=>({id:e.id,title:e.title,kind:e.kind,reason:e.imageMatchReason})),representatives:sections.filter(s=>s.imageSubject).map(s=>({id:s.id,subject:s.imageSubject,image:s.image,source:s.imageSourceUrl}))};
}
