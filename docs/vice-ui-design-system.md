# VICE UI — Rockstar × Town
An original visual system for the fan companion, informed by the public navigation of https://gtatown.com/ and the cinematic hierarchy at https://www.rockstargames.com/VI. No new proprietary artwork, fonts or third-party source code are imported.

- One final presentation layer (ViceUI.css) standardizes tokens, typography, spacing, surfaces and responsive behavior while existing effects remain loaded.
- Existing pause menu, preview transitions, all destinations, source links, data, spoiler protection, bookmarks and tools remain intact.
- Contextual desktop menus use existing section routes, photos and Radix popovers; mobile gets a full-screen menu with the full atlas tree and a direct directory route. Desktop sidebar is collapsible.
- Existing home chapters gain stronger editorial scale. Catalogues retain grouping, filters, views, pagination and source attribution. Dossiers retain every section, source and media control, with scrollable chapter navigation and segmented performance meters.
- Full-screen search retains scope and results, keyboard shortcuts and close/focus behavior.
- Automated browser tests exercise the compiled build at 1440, 820, 390 and 320 px, verify interaction and layout, and produce screenshots. Existing integrity and motion checks are still required.
- The redesign does not replace the previous 14 CSS files wholesale, to avoid breaking component-specific motion and layouts; it consolidates the shared presentation rules in a single final layer.
