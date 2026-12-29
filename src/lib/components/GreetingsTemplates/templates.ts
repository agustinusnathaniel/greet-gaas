import type { OccasionsKeyType, OccasionTemplateType } from './types';

/** Illustrations from Freepik Storyset, whose free license needs the credit. */
const storyset = (...imageSrc: Array<string>) => ({
  imageSrc,
  assetSource: { name: 'Freepik Storyset', url: 'https://storyset.com' },
});

const art = {
  newYear: storyset(
    '/new-year/Celebration-bro.svg',
    '/new-year/Celebration-cuate.svg',
    '/new-year/Celebration-pana.svg',
    '/new-year/Celebration-rafiki.svg',
    '/new-year/Happy New Year-amico.svg',
    '/new-year/Happy New Year-bro.svg',
    '/new-year/Happy New Year-cuate.svg',
    '/new-year/Happy New Year-pana.svg',
  ),
  chineseNewYear: storyset(
    '/chinese-new-year/People celebrating Chinese New Year-amico.svg',
    '/chinese-new-year/People celebrating Chinese New Year-bro.svg',
    '/chinese-new-year/People celebrating Chinese New Year-cuate.svg',
    '/chinese-new-year/People celebrating Chinese New Year-pana.svg',
    '/chinese-new-year/People celebrating Chinese New Year-rafiki.svg',
  ),
  valentinesDay: storyset(
    '/valentines-day/valentines-day-surprise-amico.svg',
    '/valentines-day/valentines-day-surprise-cuate.svg',
    '/valentines-day/valentines-day-surprise-pana.svg',
  ),
  ramadan: storyset(
    '/ramadan/ramadan-kareem-amico.svg',
    '/ramadan/ramadan-kareem-cuate.svg',
    '/ramadan/ramadan-kareem-pana.svg',
  ),
  eidAlFitr: storyset(
    '/eid-al-fitr/eid-al-fitr-cuate.svg',
    '/eid-al-fitr/eid-al-fitr-pana.svg',
    '/eid-al-fitr/eid-al-fitr-rafiki.svg',
  ),
  easter: storyset(
    '/easter/easter-bunny-amico.svg',
    '/easter/easter-bunny-cuate.svg',
    '/easter/easter-bunny-pana.svg',
  ),
  mothersDay: storyset(
    '/mothers-day/mothers-day-amico.svg',
    '/mothers-day/mothers-day-cuate.svg',
    '/mothers-day/mothers-day-pana.svg',
  ),
  // Storyset has nothing for Eid al-Adha; these two name no holiday.
  eidAlAdha: storyset(
    '/eid-al-fitr/eid-al-fitr-pana.svg',
    '/ramadan/ramadan-kareem-cuate.svg',
  ),
  islamicNewYear: storyset(
    '/islamic-new-year/islamic-new-year-amico.svg',
    '/islamic-new-year/islamic-new-year-cuate.svg',
    '/islamic-new-year/islamic-new-year-pana.svg',
  ),
  fathersDay: storyset(
    '/fathers-day/fathers-day-amico.svg',
    '/fathers-day/fathers-day-cuate.svg',
    '/fathers-day/fathers-day-pana.svg',
  ),
  halloween: storyset(
    '/halloween/halloween-party-amico.svg',
    '/halloween/halloween-party-bro.svg',
    '/halloween/halloween-party-pana.svg',
  ),
  diwali: storyset(
    '/diwali/people-celebrating-diwali-bro.svg',
    '/diwali/people-celebrating-diwali-pana.svg',
  ),
  thanksgiving: storyset(
    '/thanksgiving/people-celebrating-thanksgiving-amico.svg',
    '/thanksgiving/people-celebrating-thanksgiving-bro.svg',
    '/thanksgiving/people-celebrating-thanksgiving-pana.svg',
  ),
  christmas: storyset(
    '/christmas/Christmas stocking-amico.svg',
    '/christmas/Christmas stocking-pana.svg',
    '/christmas/Christmas tree-rafiki.svg',
  ),
};

export const occasionTemplates: Record<OccasionsKeyType, OccasionTemplateType> =
  {
    'new-year': { title: 'Happy New Year!', ...art.newYear },
    'chinese-new-year': {
      title: 'Happy Chinese New Year!',
      ...art.chineseNewYear,
    },
    'valentines-day': { title: "Happy Valentine's Day!", ...art.valentinesDay },
    ramadan: { title: 'Ramadan Kareem!', ...art.ramadan },
    'eid-al-fitr': { title: 'Eid Mubarak!', ...art.eidAlFitr },
    easter: { title: 'Happy Easter!', ...art.easter },
    'mothers-day': { title: "Happy Mother's Day!", ...art.mothersDay },
    'eid-al-adha': { title: 'Eid al-Adha Mubarak!', ...art.eidAlAdha },
    'islamic-new-year': {
      title: 'Happy Islamic New Year!',
      ...art.islamicNewYear,
    },
    'fathers-day': { title: "Happy Father's Day!", ...art.fathersDay },
    halloween: { title: 'Happy Halloween!', ...art.halloween },
    diwali: { title: 'Happy Diwali!', ...art.diwali },
    thanksgiving: { title: 'Happy Thanksgiving!', ...art.thanksgiving },
    christmas: { title: 'Merry Christmas!', ...art.christmas },
    'tahun-baru': {
      title: 'Selamat Tahun Baru!',
      language: 'id',
      ...art.newYear,
    },
    imlek: {
      title: 'Selamat Tahun Baru Imlek!',
      language: 'id',
      ...art.chineseNewYear,
    },
    'puasa-ramadan': {
      title: 'Selamat Menunaikan Ibadah Puasa!',
      language: 'id',
      ...art.ramadan,
    },
    nyepi: {
      title: 'Selamat Hari Raya Nyepi!',
      language: 'id',
      imageSrc: ['/indonesia/nyepi.svg'],
    },
    'idul-fitri': {
      title: 'Selamat Idul Fitri!',
      subTitle: 'Mohon maaf lahir dan batin',
      language: 'id',
      ...art.eidAlFitr,
    },
    paskah: { title: 'Selamat Paskah!', language: 'id', ...art.easter },
    waisak: {
      title: 'Selamat Hari Raya Waisak!',
      language: 'id',
      imageSrc: ['/indonesia/waisak.svg'],
    },
    'idul-adha': {
      title: 'Selamat Idul Adha!',
      language: 'id',
      ...art.eidAlAdha,
    },
    'tahun-baru-islam': {
      title: 'Selamat Tahun Baru Islam!',
      language: 'id',
      ...art.islamicNewYear,
    },
    kemerdekaan: {
      title: 'Dirgahayu Republik Indonesia!',
      language: 'id',
      imageSrc: ['/indonesia/kemerdekaan.svg'],
    },
    natal: { title: 'Selamat Natal!', language: 'id', ...art.christmas },
  };
