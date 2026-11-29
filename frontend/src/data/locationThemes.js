const themes = {
  'vice-city': {
    accent:'#FF8FCB', secondary:'#67E8F9', surface:'#17152E', surfaceAlt:'#25183A', glow:'#D946EF', ink:'#FFF5FB', label:'vice-city',
  },
  'leonida-keys': {
    accent:'#75E6D1', secondary:'#FFAB8A', surface:'#102A32', surfaceAlt:'#173943', glow:'#35C9C1', ink:'#F2FFFC', label:'leonida-keys',
  },
  grassrivers: {
    accent:'#C5DB79', secondary:'#69B6A5', surface:'#172A25', surfaceAlt:'#23372A', glow:'#89A94B', ink:'#FAFFE8', label:'grassrivers',
  },
  'port-gellhorn': {
    accent:'#F4A06C', secondary:'#83B5C4', surface:'#2A1E1D', surfaceAlt:'#3B2926', glow:'#D8694D', ink:'#FFF5ED', label:'port-gellhorn',
  },
  ambrosia: {
    accent:'#EFC267', secondary:'#91B36A', surface:'#28251A', surfaceAlt:'#393321', glow:'#C98C37', ink:'#FFF8E6', label:'ambrosia',
  },
  'mount-kalaga': {
    accent:'#B8D69F', secondary:'#83BFE5', surface:'#17271F', surfaceAlt:'#23382B', glow:'#5F8F6B', ink:'#F5FFF1', label:'mount-kalaga',
  },
};

const characterPresets = {
  'jason-duval': {accent:'#AEE6C5',secondary:'#79C8E8',surface:'#14272A',surfaceAlt:'#20383A',glow:'#62B998',ink:'#F2FFF8'},
  'lucia-caminos': {accent:'#FF9A7D',secondary:'#F5D66F',surface:'#311A24',surfaceAlt:'#46222D',glow:'#E85D75',ink:'#FFF6EC'},
  'cal-hampton': {accent:'#A9DCC9',secondary:'#E4BD67',surface:'#202B28',surfaceAlt:'#303A30',glow:'#68A98E',ink:'#F4FFF8'},
  'boobie-ike': {accent:'#F3C45F',secondary:'#F07EAB',surface:'#2D1D2B',surfaceAlt:'#43283A',glow:'#D9933F',ink:'#FFF8E7'},
  'dre-quan-priest': {accent:'#C8A6FF',secondary:'#70D9E8',surface:'#211A35',surfaceAlt:'#302449',glow:'#8E67DD',ink:'#FAF5FF'},
  'bae-luxe': {accent:'#FF83C6',secondary:'#78D9FF',surface:'#2B1834',surfaceAlt:'#402044',glow:'#D84CA2',ink:'#FFF4FC'},
  'roxy-rashad': {accent:'#FF83C6',secondary:'#78D9FF',surface:'#2B1834',surfaceAlt:'#402044',glow:'#D84CA2',ink:'#FFF4FC'},
  'real-dimez': {accent:'#FF83C6',secondary:'#78D9FF',surface:'#2B1834',surfaceAlt:'#402044',glow:'#D84CA2',ink:'#FFF4FC'},
  'raul-bautista': {accent:'#F39A72',secondary:'#F1C45B',surface:'#2C1E1D',surfaceAlt:'#422A25',glow:'#C65A3F',ink:'#FFF7EE'},
  'brian-heder': {accent:'#E8B77A',secondary:'#6ED1C5',surface:'#28251E',surfaceAlt:'#393228',glow:'#B97842',ink:'#FFF9EC'},
};

const characterPalettes = [
  {accent:'#F39BBA',secondary:'#78D8E2',surface:'#281A2B',surfaceAlt:'#3A243B',glow:'#CB5C92',ink:'#FFF5FA'},
  {accent:'#F1C66E',secondary:'#8CCFAE',surface:'#29251B',surfaceAlt:'#3C3423',glow:'#C68B3D',ink:'#FFF9E8'},
  {accent:'#A8C8FF',secondary:'#C69CF2',surface:'#1E2335',surfaceAlt:'#2B3048',glow:'#668DCF',ink:'#F5F8FF'},
  {accent:'#80DDD0',secondary:'#F3A983',surface:'#152B2D',surfaceAlt:'#203B3D',glow:'#4EAAA3',ink:'#F2FFFD'},
  {accent:'#E9A083',secondary:'#E9D06D',surface:'#30201E',surfaceAlt:'#432B27',glow:'#C66B52',ink:'#FFF7EE'},
  {accent:'#B9D98E',secondary:'#78BBDD',surface:'#1B2A22',surfaceAlt:'#283A2D',glow:'#719D59',ink:'#F8FFF1'},
  {accent:'#D8A8F0',secondary:'#F29AB5',surface:'#281D32',surfaceAlt:'#3A2945',glow:'#9E65C1',ink:'#FFF6FF'},
  {accent:'#F0AE76',secondary:'#8EC7D2',surface:'#2B211F',surfaceAlt:'#3D2F2B',glow:'#B96D48',ink:'#FFF8F1'},
];

const hash = value => Array.from(value||'').reduce((total,char)=>((total*31)+char.charCodeAt(0))>>>0,7);

export const locationThemeFor = item => item?.kind === 'Region' && themes[item.id] ? {...themes[item.id],kind:'location'} : undefined;
export const characterThemeFor = item => {
  if(item?.kind!=='Character')return undefined;
  const palette=characterPresets[item.id]||characterPalettes[hash(item.id)%characterPalettes.length];
  return {...palette,label:item.id,kind:'character'};
};
export const entryThemeFor = item => locationThemeFor(item)||characterThemeFor(item);

export const entryThemeStyle = item => {
  const theme=entryThemeFor(item);
  return theme ? {
    '--location-accent':theme.accent,
    '--location-secondary':theme.secondary,
    '--location-surface':theme.surface,
    '--location-surface-alt':theme.surfaceAlt,
    '--location-glow':theme.glow,
    '--location-ink':theme.ink,
    '--section-accent':theme.accent,
    '--gradient-heading':`linear-gradient(112deg, ${theme.ink} 0%, ${theme.accent} 54%, ${theme.secondary} 100%)`,
  } : undefined;
};

export const locationThemeStyle = entryThemeStyle;

