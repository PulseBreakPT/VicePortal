import fs from 'fs';
import path from 'path';

const read = relative => fs.readFileSync(path.join(__dirname, relative), 'utf8');

describe('root card cascade', () => {
  test('defines one token-driven card contract with accessible states', () => {
    const css = read('RockstarCards.css');
    expect(css).toContain('.atlas-app [data-card]');
    expect(css).toContain('--vp-card-radius-xl');
    expect(css).toContain('--vp-card-shadow-hover');
    expect(css).toContain('[data-card-action]:is(:hover,:focus-within)');
    expect(css).toContain('@media(prefers-reduced-motion:reduce)');
    expect(css).toContain('@media(forced-colors:active)');
  });

  test.each([
    ['components/portal/CatalogGrid.js', 'data-card="catalog"'],
    ['components/Stories.js', 'data-card="news"'],
    ['components/Stories.js', 'data-card="feature"'],
    ['components/Gallery.js', 'data-card="media"'],
    ['components/World.js', 'data-card="feature"'],
    ['components/TownHub.js', 'data-card="banner"'],
    ['components/TownEdition.js', 'data-card="compact"'],
    ['components/RockstarExperience.js', 'data-card="feature"'],
    ['components/portal/DirectoryPage.js', 'data-card="directory"'],
    ['components/portal/ComparePage.js', 'data-card="panel"'],
    ['components/portal/MapPage.js', 'data-card="compact"'],
    ['components/portal/SectionPage.js', 'data-card="panel"'],
    ['components/portal/ViceFitsPage.js', 'data-card="compact"'],
  ])('%s joins the root cascade', (file, marker) => {
    expect(read(file)).toContain(marker);
  });
});
