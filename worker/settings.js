// Files the admin uploads in the “Bosh sahifa” section. Each slot keeps one file.
// `min` is the smallest sharp size and the best shape. `fit` tells the admin page how the site
// uses the picture: `fill` covers the screen unless that would cut away too much (then it is
// shown whole), `cover` always fills its place and trims the edges.
const WIDE_HINT = 'Ekranni to‘liq qoplashi uchun keng rasm eng yaxshisi: 2560×1160 px (kamida 1920×870). 16:9 rasm ham bo‘ladi, faqat tepa va pastidan biroz kesiladi. Asosiy narsani o‘rtaga joylang.';
const sectionBackground = (name) => ({
  kind: 'image', label: `${name} foni`, min: '1920x870', fit: 'fill',
  hint: `Yuqori menyuda «${name}» bosilganda bosh ekranda chiqadi. ${WIDE_HINT}`,
});
const sectionBanner = (name) => ({
  kind: 'image', label: `${name} kichik banneri`, min: '2400x600', fit: 'cover',
  hint: `Pastdagi katalogda «${name}» sarlavhasi ortidagi uzun ingichka rasm. Yuklanmasa, «${name} foni» ishlatiladi. Tavsiya: 2400×600 px (4:1). Asosiy narsani o‘rtaga joylang: telefonda chetlari kesiladi.`,
});

export const homeMediaSlots = {
  intro: {
    kind: 'image', label: 'Kirish rasmi', min: '1920x1080', fit: 'cover',
    hint: 'Saytga kirganda «Sayohatga tayyormisiz?» yozuvi ostida butun ekranni to‘ldiradi, chetlari biroz kesilishi mumkin. Samolyot ichidan, illyuminator orqali olingan rasm. Tavsiya: 1920×1080 px yoki kattaroq, 16:9.',
  },
  music: {
    kind: 'audio', label: 'Musiqa (MP3)',
    hint: 'Yuklangach, bosh sahifada musiqa tugmasi chiqadi. Musiqa mijoz «Ha, boshladik!» yoki musiqa tugmasini bosganda boshlanadi. MP3, 16 MB gacha.',
  },
  hero: {
    kind: 'image', label: 'Reklama uchun umumiy fon', min: '1920x870', fit: 'fill',
    hint: `Turpaketning va bo‘limning o‘z rasmi bo‘lmasa, slayderda shu rasm chiqadi. ${WIDE_HINT}`,
  },
  bg_domestic: sectionBackground('Ichki turizm'),
  banner_domestic: sectionBanner('Ichki turizm'),
  bg_international: sectionBackground('Tashqi turizm'),
  banner_international: sectionBanner('Tashqi turizm'),
  bg_guide: sectionBackground('Gid xizmati'),
  banner_guide: sectionBanner('Gid xizmati'),
  bg_education: sectionBackground('Ta’lim va biznes'),
  banner_education: sectionBanner('Ta’lim va biznes'),
};

export const MEDIA_PATH = /^\/media\/[a-f0-9-]{36}\.(?:jpg|png|webp|mp3)$/;

export async function homeMedia(db) {
  const row = await db.prepare("SELECT value FROM site_settings WHERE key = 'home_media'").first();
  let stored = {};
  try {
    stored = row ? JSON.parse(row.value) : {};
  } catch {
    stored = {};
  }
  return Object.fromEntries(Object.keys(homeMediaSlots).map((slot) => {
    const path = stored[slot];
    return [slot, typeof path === 'string' && MEDIA_PATH.test(path) ? path : ''];
  }));
}

export async function saveHomeMedia(db, media) {
  await db.prepare(`
    INSERT INTO site_settings (key, value) VALUES ('home_media', ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value
  `).bind(JSON.stringify(media)).run();
}

// Title and text of each section's banners (the section slide on the home screen and the
// catalog banner), written by the admin per language. An empty value keeps the built-in words.
export const sectionTextLimits = { title: 80, text: 500 };
export const sectionKeys = ['domestic', 'international', 'guide', 'education'];
export const sectionTextLanguages = ['uz', 'en', 'de'];

export async function sectionTexts(db) {
  const row = await db.prepare("SELECT value FROM site_settings WHERE key = 'section_text'").first();
  let stored = {};
  try {
    stored = row ? JSON.parse(row.value) : {};
  } catch {
    stored = {};
  }
  const text = (value, limit) => (typeof value === 'string' ? value.slice(0, limit) : '');
  return Object.fromEntries(sectionKeys.map((key) => [key, Object.fromEntries(sectionTextLanguages.map((language) => {
    const item = stored?.[key]?.[language] ?? {};
    return [language, { title: text(item.title, sectionTextLimits.title), text: text(item.text, sectionTextLimits.text) }];
  }))]));
}

export async function saveSectionTexts(db, texts) {
  await db.prepare(`
    INSERT INTO site_settings (key, value) VALUES ('section_text', ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value
  `).bind(JSON.stringify(texts)).run();
}
