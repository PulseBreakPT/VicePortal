import { entryThemeFor, entryThemeStyle } from './locationThemes';

const relativeLuminance = hex => {
  const channels=hex.slice(1).match(/../g).map(value=>parseInt(value,16)/255).map(value=>value<=.03928?value/12.92:((value+.055)/1.055)**2.4);
  return .2126*channels[0]+.7152*channels[1]+.0722*channels[2];
};
const contrast = (foreground,background) => {
  const a=relativeLuminance(foreground),b=relativeLuminance(background);
  return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
};

describe('Location and character themes',()=>{
  test('all six official regions receive distinct researched palettes',()=>{
    const ids=['vice-city','leonida-keys','grassrivers','port-gellhorn','ambrosia','mount-kalaga'];
    const palettes=ids.map(id=>entryThemeFor({id,kind:'Region'}));
    expect(palettes.every(theme=>theme?.kind==='location')).toBe(true);
    expect(new Set(palettes.map(theme=>theme.accent)).size).toBe(ids.length);
  });

  test('every character receives a stable palette, including profiles without a preset',()=>{
    const known=entryThemeFor({id:'lucia-caminos',kind:'Character'});
    const fallback=entryThemeFor({id:'supporting-profile-417',kind:'Character'});
    expect(known.kind).toBe('character');
    expect(fallback).toEqual(entryThemeFor({id:'supporting-profile-417',kind:'Character'}));
    expect(entryThemeStyle({id:'supporting-profile-417',kind:'Character'})['--section-accent']).toBe(fallback.accent);
  });

  test('title colours remain readable against their themed surfaces',()=>{
    const records=[
      ...['vice-city','leonida-keys','grassrivers','port-gellhorn','ambrosia','mount-kalaga'].map(id=>({id,kind:'Region'})),
      ...['jason-duval','lucia-caminos','cal-hampton','boobie-ike','dre-quan-priest','real-dimez','raul-bautista','brian-heder','supporting-profile-417'].map(id=>({id,kind:'Character'})),
    ];
    records.forEach(record=>{
      const theme=entryThemeFor(record);
      expect(contrast(theme.accent,theme.surface)).toBeGreaterThanOrEqual(4.5);
    });
  });
});

