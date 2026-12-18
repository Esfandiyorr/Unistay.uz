export const categoryKeys = ['domestic', 'international', 'guide', 'education'];

// Files the admin uploads for the home page. Each slot keeps one file.
export const mediaSlots = {
  intro: {
    kind: 'image', group: 'intro', label: 'Kirish rasmi',
    hint: 'Samolyot ichidan, illyuminator orqali olingan rasm. Gorizontal, kamida 1920×1080 px.',
  },
  music: {
    kind: 'audio', group: 'intro', label: 'Kirish qo‘shig‘i',
    hint: '“Ha, boshladik!” tugmasi bosilganda chalinadi. MP3, M4A yoki OGG, 15 MB gacha.',
  },
  hero: {
    kind: 'image', group: 'backgrounds', label: 'Bosh sahifa foni',
    hint: 'Bosh sahifadagi katta fon. Gorizontal, kamida 1920×1080 px.',
  },
  bg_domestic: { kind: 'image', group: 'backgrounds', label: 'Ichki turizm foni', hint: 'Bu bo‘limda turpaket bo‘lmasa ko‘rinadi.' },
  bg_international: { kind: 'image', group: 'backgrounds', label: 'Chiquvchi turizm foni', hint: 'Bu bo‘limda turpaket bo‘lmasa ko‘rinadi.' },
  bg_guide: { kind: 'image', group: 'backgrounds', label: 'Gid xizmati foni', hint: 'Bu bo‘limda turpaket bo‘lmasa ko‘rinadi.' },
  bg_education: { kind: 'image', group: 'backgrounds', label: 'Ta’lim va biznes foni', hint: 'Bu bo‘limda turpaket bo‘lmasa ko‘rinadi.' },
};

export const contactFields = {
  phone: { label: 'Telefon raqami', limit: 32, placeholder: '+998 90 123 45 67' },
  phone2: { label: 'Qo‘shimcha telefon', limit: 32, placeholder: '+998 91 123 45 67' },
  telegram: { label: 'Telegram', limit: 64, placeholder: '@unistay_uz' },
  instagram: { label: 'Instagram', limit: 64, placeholder: '@unistay.uz' },
  email: { label: 'Elektron pochta', limit: 120, placeholder: 'info@unistay.uz' },
  address: { label: 'Manzil', limit: 200, placeholder: 'Termiz shahri, ...' },
  hours: { label: 'Ish vaqti', limit: 80, placeholder: 'Du–Sha, 9:00–18:00' },
};

const MEDIA_PATH = /^\/media\/[a-f0-9-]{36}\.[a-z0-9]{3,4}$/;

export async function siteSettings(db) {
  const row = await db.prepare("SELECT value FROM site_settings WHERE key = 'site'").first();
  let stored = {};
  try {
    stored = row ? JSON.parse(row.value) : {};
  } catch {
    stored = {};
  }
  const media = Object.fromEntries(Object.keys(mediaSlots).map((slot) => {
    const path = stored.media?.[slot];
    return [slot, typeof path === 'string' && MEDIA_PATH.test(path) ? path : ''];
  }));
  const contact = Object.fromEntries(Object.keys(contactFields).map((field) => [field, String(stored.contact?.[field] ?? '')]));
  return { media, contact };
}

export async function saveSiteSettings(db, settings) {
  await db.prepare(`
    INSERT INTO site_settings (key, value) VALUES ('site', ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value
  `).bind(JSON.stringify(settings)).run();
}

export function categoryBackground(settings, category) {
  return settings.media[`bg_${category}`] || settings.media.hero;
}
