// Files the admin uploads in the “Bosh sahifa” section. Each slot keeps one file.
export const homeMediaSlots = {
  intro: {
    kind: 'image', label: 'Kirish rasmi',
    hint: 'Saytga kirganda «Sayohatga tayyormisiz?» yozuvi ostida chiqadi. Samolyot ichidan, illyuminator orqali olingan rasm. Tavsiya: 1920×1080 px.',
  },
  music: {
    kind: 'audio', label: 'Musiqa (MP3)',
    hint: 'Yuklangach, bosh sahifada musiqa tugmasi chiqadi. Musiqa mijoz «Ha, boshladik!» yoki musiqa tugmasini bosganda boshlanadi. MP3, 16 MB gacha.',
  },
  hero: {
    kind: 'image', label: 'Reklama uchun umumiy fon',
    hint: 'Turpaketning reklama rasmi bo‘lmasa, slayderda shu rasm chiqadi. Tavsiya: 1920×1080 px.',
  },
  bg_domestic: { kind: 'image', label: 'Ichki turizm foni', hint: 'Bo‘lim kartochkasi va bo‘sh slayd foni. Tavsiya: 1920×1080 px.' },
  bg_international: { kind: 'image', label: 'Tashqi turizm foni', hint: 'Bo‘lim kartochkasi va bo‘sh slayd foni. Tavsiya: 1920×1080 px.' },
  bg_guide: { kind: 'image', label: 'Gid xizmati foni', hint: 'Bo‘lim kartochkasi va bo‘sh slayd foni. Tavsiya: 1920×1080 px.' },
  bg_education: { kind: 'image', label: 'Ta’lim va biznes foni', hint: 'Bo‘lim kartochkasi va bo‘sh slayd foni. Tavsiya: 1920×1080 px.' },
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
