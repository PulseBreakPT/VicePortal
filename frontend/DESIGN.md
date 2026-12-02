# Vice Atlas pause landing
Reference: [GTA Town homepage](https://gtatown.com/), observed 2 December 2026 at 1920px and 390px and compared with the previous Vice Atlas production homepage. Reference presentation: navy backdrop, cream condensed display type, pink pill action, centred masthead, white selected menu row, and a map illustration occupying the opposite column.

Vice Atlas implements those layout patterns with its own artwork, code, name, menu destinations and editorial copy. The coastline graphic is a decorative schematic, not navigational data. There is no dependency on the reference site's assets or styles. The actual map, saved records, spoiler preferences, search and canonical catalogue routes keep their existing behavior.

The layout places the intro and fast navigation on the left at desktop widths. At narrow widths the illustration sits between the introduction and fast navigation, with a persistent five-destination bar. Keyboard navigation, text alternatives and reduced motion are supported. The shared interior design adapts the darker catalogue shell, cream chapter headings, tighter cover bands, understated list rows, brighter selected navigation and smaller footer treatment. Confirmed reference pages: Vehicles, Weapons, Characters, Jason Duval, Progress, Guides, and the Map. Catalogue grouping, editorial details, provider controls, and search interactions stay native to Vice Atlas; the map visuals within the provider iframe are independent of this design.

The Barlow Condensed display font is self-hosted under the SIL Open Font License so the intended typography does not depend on third-party font requests.

## Whole-site inventory and responsive follow-up

The GTA Town public sitemap index was fetched on 2 December 2026: all 118 child sitemaps returned, with 15,291 distinct URLs. This is URL inventory coverage, not 15,291 individual visual checks; translated copies and repeated record templates are grouped. The English-facing entries counted 8,325. Biggest families: locations, style, garage, creator pages, map, news and progress tracking.

Desktop and phone reference captures covered homepage, garage catalogue and a character dossier; desktop also covered progress, collectibles, the map, guides and news. Reproduced patterns include an illustrated desktop mega menu, horizontal section tabs, technical catalogue rows, and consistent compact touch controls. Vice Atlas keeps its own content, images, navigational route registry, stored preferences and interactive providers. External accounts, creator publishing, map provider controls and GTA Town-only tools are not duplicated by this design.

## Leonida Field Guide: fused homepage

Reference: GTA Town and the official Rockstar Games GTA VI homepage, captured on 2 December 2026 at 1440 × 900. GTA Town's observed visual language is a navy/cream pause menu, map preview, compact illustrated routes, and popular tools. Rockstar's current illustrated launch mosaic uses a wide art-led hero followed by large cast, media, and location chapters. The Vice Atlas composition fuses the two: a custom asymmetric poster/map/trailer frame and dock lead to an illustrated quick index, expandable categories, protagonist portraits, news/media frames, a panoramic map finale, and a redesigned colophon. The visual assets already in the project are credited where used. No external page markup, logos, or source CSS is taken.

Homepage palette: ink `#11121f`, translucent studio `#1a1b2c`, parchment `#f9f1e7`, pink controls `#ff9ebe`, sunset title accent `#ffcc9b`, turquoise map accent `#64e5d1`. Reuses the self-hosted Vice Display face. Desktop puts shortcuts directly beneath the cinematic frame; mobile uses a narrower poster crop, paired map/trailer cards, and two rows of route controls without hiding any destinations. The map drawing is decorative; the existing interactive map route and provider are unchanged. Interior routing, content, and navigation remain unchanged.

The poster scrim, surface atmosphere, and the primary sunset action use perceptual OKLCH interpolation. A plain sRGB fallback comes first; supporting browsers blend rose into amber with the shorter hue path. The scrim uses an opaque dark floor under the text instead of relying on the artwork for contrast.

## Leonida Field Operations

References: NASA's [Eyes suite](https://science.nasa.gov/eyes/) for cartography-led exploration and [NASA Web Design System](https://designsystem.nasa.gov/) for restrained information hierarchy. This is a fan-site adaptation, not NASA branding, and uses no agency assets. The homepage retains the cinematic mosaic, map preview and sunset OKLCH action, now framed by survey-grid surfaces, cyan reference marks, compact mono labels and a tabular catalogue strip. The strip counts actual visible catalogue records by unique ID; it is not game-wide telemetry. Interior catalogues, dossiers, navigation and map chrome share the same midnight blue panel system without changing their functions or route structure.

## Cinema Edition

The 2 December 2026 Rockstar GTA VI page is the primary art-direction reference: prioritise the artwork, environment and cast over a technical frame. The opening now uses full-bleed key art, warm display type and a legible, reduced-motion-safe OKLCH scrim. The navigation remains on top of the composition; operational counts move out of the first frame and below the artwork-driven Screening Room and Atlas links. The route dock remains immediately after the poster. Interior content uses warmer plum panels, stronger text contrast and the same editorial palette; the established tools, URLs and providers stay intact. The art already bundled with Vice Atlas is credited, and the independent fan guide is not presented as an official game site.

## Shared GTA Town visual primitives

The latest pass makes GTA Town the primary reference for titles, controls, navigation, lists and surfaces while retaining the Cinema Edition's image-led opening. The interface uses cool midnight, cream/coral typography and light selected toggles. Hairline borders do most of the separation, with stronger shadows reserved for drawers, popovers and other floating UI. Root tokens are inherited by the portalled elements so searches and filters do not fall back to a different theme. The pass is shared by the homepage, categories, records and map chrome; data, provider behavior and routes are unchanged. Mobile scroll padding leaves room for the bottom bar, and focused controls retain a visible outline.
