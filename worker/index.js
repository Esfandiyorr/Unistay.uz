import { duration, languageFor, localizedPath, translate } from './i18n.js';
import {
  bookingTitle, localizeTour, requiredTourText, tourTextLimits, translatedTourFields,
} from './tour-text.js';
import { assets } from 'unistay:assets';
import { ensureCatalog } from './catalog.js';
import { cloudflareAdminAccessError } from './admin-access.js';
import {
  adminBookings, adminGroups, adminHomeMedia, adminMessages, adminPayment, adminReviews, adminTourForm, adminTours,
  groupStatuses, reviewStatuses,
} from './admin-views.js';
import { messageLimits } from './contact.js';
import { homeMedia, homeMediaSlots, MEDIA_PATH, saveHomeMedia } from './settings.js';
import { priceModes, SERVICE_NOTE_LIMIT, serviceNames, serviceStates } from './services.js';
import {
  bookingResult, categoryNames, groupRequestPage, home, infoPage, lookupPage, placesCatalog, priceParts, statusNames,
  tourDetail,
} from './views.js';

const MB = 1024 * 1024;
const MAX_PHOTO = 5 * MB;
const MAX_AUDIO = 16 * MB;
const MAX_FORM = 48 * 1024;
const MAX_REVIEW_PHOTOS = 3;
const PER_PAGE = 25;
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_RE = /^US(?:-[A-HJ-NP-Z2-9]{4}){4}$/;
const ID_RE = /^[a-z0-9-]{1,64}$/;
const NUMBER_RE = /^\d{1,12}$/;
const TIME_RE = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const MEDIA_RE = /^\/media\/([a-f0-9-]{36}\.(?:jpg|png|webp|mp3))$/;
const todayFormatter = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tashkent', dateStyle: 'short' });
const mediaTypes = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', mp3: 'audio/mpeg' };
const PAGE_POLICY = "default-src 'self'; img-src 'self' blob:; media-src 'self' blob:; object-src 'none'; base-uri 'none'; form-action 'self'";

function reply(body, status, headers = {}) {
  return new Response(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'no-referrer',
      'X-Content-Type-Options': 'nosniff',
      ...headers,
    },
  });
}

function html(body, status = 200) {
  return reply(body, status, { 'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': PAGE_POLICY });
}

const redirect = (path) => reply(null, 303, { Location: path });
const today = () => todayFormatter.format(new Date());
const now = () => new Date().toISOString();
const clean = (form, field, max = 2500) => String(form.get(field) ?? '').trim().slice(0, max + 1);
const inRange = (value, min, max) => /^\d+$/.test(value) && Number(value) >= min && Number(value) <= max;
const inEnum = (values, key) => Object.hasOwn(values, key);
const list = async (stmt) => (await stmt.all()).results;
const phoneIsValid = (phone) => {
  const digits = phone.replace(/\D/g, '').length;
  return /^\+?[0-9][0-9 ()-]*$/.test(phone) && phone.length <= 32 && digits >= 7 && digits <= 15;
};
const emailIsValid = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

function codeForBooking() {
  const characters = Array.from(crypto.getRandomValues(new Uint8Array(16)), (n) => ALPHABET[n % ALPHABET.length]);
  return 'US-' + characters.join('').match(/.{4}/g).join('-');
}

function dateFormatIsValid(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}
const dateIsValid = (value) => dateFormatIsValid(value) && value >= today();

function assetResponse(request, pathname) {
  const asset = assets[pathname];
  if (!asset) return notFound();
  const body = request.method === 'HEAD' ? null : asset.base64
    ? Uint8Array.from(atob(asset.base64), (c) => c.charCodeAt(0)) : asset.text;
  return reply(body, 200, {
    'Content-Type': asset.type,
    'Cache-Control': 'public, max-age=600',
    'Content-Length': String(asset.size),
  });
}

// The earlier live 3D map of the one-day Termez tour (termiz-xarita/index.html, MapLibre GL)
// stays reachable at its own address. It loads the map library, fonts, satellite imagery,
// terrain and roads from public hosts, so it gets its own, wider policy.
const MAP_PAGE = '/termiz-xarita/index.html';
const MAP_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://unpkg.com",
  "style-src 'self' 'unsafe-inline' https://unpkg.com https://fonts.googleapis.com",
  'font-src https://fonts.gstatic.com',
  "img-src 'self' data: blob: https://server.arcgisonline.com",
  "connect-src 'self' https://router.project-osrm.org https://server.arcgisonline.com https://s3.amazonaws.com",
  'worker-src blob:',
  'child-src blob:',
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
].join('; ');

function termezMap(request, url, path) {
  if (path.startsWith('/termiz-xarita/images/')) return assetResponse(request, path);
  if (path !== '/termiz-xarita' && path !== MAP_PAGE) return notFound();
  if (url.pathname !== '/termiz-xarita/') return reply(null, 301, { Location: `/termiz-xarita/${url.search}` });
  const page = assets[MAP_PAGE];
  if (!page) return notFound();
  return reply(page.text, 200, {
    'Content-Type': page.type,
    'Cache-Control': 'public, max-age=300',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Content-Security-Policy': MAP_POLICY,
  });
}

// Uploaded photos and the home page music. Audio players on phones ask for byte ranges.
async function mediaResponse(request, env, pathname) {
  const key = pathname.match(MEDIA_RE)?.[1];
  if (!key) return notFound();
  const headers = {
    'Content-Type': mediaTypes[key.split('.').at(-1)],
    'Cache-Control': 'public, max-age=86400',
    'Accept-Ranges': 'bytes',
  };
  if (request.method === 'HEAD') {
    const object = await env.BUCKET.head(key);
    return object ? reply(null, 200, { ...headers, 'Content-Length': String(object.size) }) : notFound();
  }
  const range = request.headers.get('Range');
  let object;
  try {
    object = await env.BUCKET.get(key, range ? { range: request.headers } : undefined);
  } catch {
    return reply(null, 416, { 'Content-Range': 'bytes */*' });
  }
  if (!object) return notFound();
  if (range && object.range) {
    const { size } = object;
    let offset;
    let length;
    if ('suffix' in object.range && object.range.suffix !== undefined) {
      length = Math.min(object.range.suffix, size);
      offset = size - length;
    } else {
      offset = object.range.offset ?? 0;
      length = Math.min(object.range.length ?? size - offset, size - offset);
    }
    return reply(object.body, 206, {
      ...headers, 'Content-Length': String(length), 'Content-Range': `bytes ${offset}-${offset + length - 1}/${size}`,
    });
  }
  return reply(object.body, 200, { ...headers, 'Content-Length': String(object.size) });
}

function notFound(message = 'Bu sahifa topilmadi.', language = 'uz') {
  return html(infoPage('Sahifa topilmadi', message, { language }), 404);
}

// ---------- Uploads ----------

function photoExtension(bytes) {
  const startsWith = (offset, signature) => signature.every((value, index) => bytes[offset + index] === value);
  if (startsWith(0, [255, 216, 255])) return 'jpg';
  if (startsWith(0, [137, 80, 78, 71, 13, 10, 26, 10])) return 'png';
  if (startsWith(0, [82, 73, 70, 70]) && startsWith(8, [87, 69, 66, 80])) return 'webp';
  return null;
}

function audioExtension(bytes) {
  // An ID3 tag, or an MPEG audio frame header.
  if (bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) return 'mp3';
  if (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0) return 'mp3';
  return null;
}

const hasFile = (value) => value instanceof File && value.size > 0;

// Reads and checks a file. Returns { buffer, extension } or { error }.
async function readUpload(file, kind = 'image') {
  const audio = kind === 'audio';
  if (file.size > (audio ? MAX_AUDIO : MAX_PHOTO)) {
    return { error: audio ? 'MP3 fayl 16 MB dan kichik bo‘lishi kerak.' : 'Rasm 5 MB dan kichik bo‘lishi kerak.' };
  }
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer.slice(0, 16));
  const extension = audio ? audioExtension(bytes) : photoExtension(bytes);
  if (!extension) return { error: audio ? 'MP3 formatidagi musiqa faylini tanlang.' : 'JPG, PNG yoki WebP rasmini tanlang.' };
  return { buffer, extension };
}

async function storeUpload(env, { buffer, extension }) {
  const key = `${crypto.randomUUID()}.${extension}`;
  await env.BUCKET.put(key, buffer, { httpMetadata: { contentType: mediaTypes[extension] } });
  return `/media/${key}`;
}

async function removeMedia(env, ...paths) {
  const keys = paths.map((path) => String(path ?? '').match(MEDIA_RE)?.[1]).filter(Boolean);
  if (keys.length) await env.BUCKET.delete(keys).catch(() => {});
}

function parsePhotos(value) {
  try {
    const photos = JSON.parse(value ?? '[]');
    return Array.isArray(photos) ? photos.filter((photo) => typeof photo === 'string' && MEDIA_PATH.test(photo)) : [];
  } catch {
    return [];
  }
}

// ---------- Public data ----------

async function paymentSettings(db) {
  const row = await db.prepare("SELECT value FROM site_settings WHERE key = 'payment'").first();
  if (!row) return null;
  try {
    const settings = JSON.parse(row.value);
    return settings.recipient && settings.account ? settings : null;
  } catch {
    return null;
  }
}

const remainingSql = `d.seats - coalesce((
  SELECT sum(b.people) FROM bookings b WHERE b.departure_id = d.id AND b.status = 'confirmed'
), 0)`;

async function upcomingDepartures(db, tourId) {
  return list(db.prepare(`
    SELECT d.id, d.date, d.time, d.meeting_point, d.seats, ${remainingSql} AS remaining
    FROM departures d WHERE d.tour_id = ? AND d.date >= ? ORDER BY d.date, d.time LIMIT 20
  `).bind(tourId, today()));
}

async function approvedReviews(db, tourId) {
  const rows = await list(db.prepare(`
    SELECT name, text, photos, photo_consent, created_at FROM reviews
    WHERE tour_id = ? AND status = 'approved' ORDER BY created_at DESC, id DESC LIMIT 12
  `).bind(tourId));
  return rows.map((row) => ({ ...row, photos: row.photo_consent ? parsePhotos(row.photos) : [] }));
}

function telegramShare(url, tour, language) {
  const link = new URL(localizedPath(`/turlar/${tour.id}`, language), url.origin).href;
  const { amount, unit } = priceParts(tour, language);
  const text = [tour.title, duration(tour.days, language), unit ? `${amount} (${unit})` : amount].join(' — ');
  return `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`;
}

async function showTour(db, url, id, options = {}) {
  const language = options.language ?? 'uz';
  const tour = await db.prepare('SELECT * FROM tours WHERE id = ? AND published = 1').bind(id).first();
  if (!tour) return notFound('Bu turpaket katalogda mavjud emas.', language);
  const localized = localizeTour(tour, language);
  const [departures, reviews, media, payment] = await Promise.all([
    upcomingDepartures(db, id), approvedReviews(db, id), homeMedia(db), tour.sample ? null : paymentSettings(db),
  ]);
  return html(tourDetail(localized, {
    today: today(),
    code: codeForBooking(),
    payment,
    departures,
    reviews,
    media,
    shareUrl: telegramShare(url, localized, language),
    group: { sent: url.searchParams.has('sorov') },
    ...options,
  }), options.status ?? 200);
}

async function findBooking(db, code) {
  if (!CODE_RE.test(code)) return null;
  return db.prepare(`
    SELECT code, tour_id, tour_title, tour_translations, departure_id, date, people, customer, total, sample, status, paid
    FROM bookings WHERE code = ?
  `).bind(code).first();
}

// ---------- Public forms ----------

async function saveBooking(db, url, id, form, language) {
  const code = clean(form, 'code', 26).toUpperCase();
  const values = {
    date: clean(form, 'date', 10),
    departure: clean(form, 'departure', 64),
    people: clean(form, 'people', 3),
    customer: clean(form, 'customer', 100),
    phone: clean(form, 'phone', 32),
  };
  const errors = (error, status = 400) => showTour(db, url, id, {
    values, error, status, language, code: CODE_RE.test(code) ? code : codeForBooking(),
  });
  const tour = await db.prepare('SELECT id, price, price_mode, sample FROM tours WHERE id = ? AND published = 1').bind(id).first();
  if (!tour) return notFound('Bu turpaket katalogda mavjud emas.', language);
  if (tour.price_mode === 'request') return errors('Bu dastur uchun guruh so‘rovini yuboring.');

  if (!CODE_RE.test(code)) return errors('Bron formasini qayta yuboring.');
  if (!inRange(values.people, 1, 20)) return errors('Kishilar soni 1 dan 20 gacha bo‘lishi kerak.');
  if (values.customer.length < 2 || values.customer.length > 100) return errors('Ism va familiyangizni kiriting.');
  if (!phoneIsValid(values.phone)) return errors('Telefon raqamini to‘g‘ri formatda kiriting.');
  const postedPrice = clean(form, 'price', 10);
  const sample = clean(form, 'sample', 1);
  if (!inRange(postedPrice, 1000, 1000000000) || !['0', '1'].includes(sample)) {
    return errors('Turpaket narxini tekshirib, formani qayta yuboring.');
  }

  const people = Number(values.people);
  const translations = "json_object('en', json_extract(t.translations, '$.en.title'), 'de', json_extract(t.translations, '$.de.title'))";
  const total = "CASE WHEN t.price_mode = 'group' THEN t.price ELSE t.price * ? END";
  let result;
  if (values.departure) {
    if (!ID_RE.test(values.departure)) return errors('Safar sanasini tanlang.');
    // The seat check and the insert are one statement, so two clients cannot take the last seats.
    result = await db.prepare(`
      INSERT INTO bookings (code, tour_id, tour_title, tour_translations, departure_id, date, people, customer, phone, total, sample, created_at)
      SELECT ?, t.id, t.title, ${translations}, d.id, d.date, ?, ?, ?, ${total}, t.sample, ?
      FROM tours t JOIN departures d ON d.tour_id = t.id
      WHERE t.id = ? AND t.published = 1 AND t.price = ? AND t.sample = ? AND t.price_mode != 'request'
        AND d.id = ? AND d.date >= ? AND ${remainingSql} >= ?
      ON CONFLICT(code) DO NOTHING
    `).bind(
      code, people, values.customer, values.phone, people, now(),
      id, Number(postedPrice), Number(sample), values.departure, today(), people,
    ).run();
  } else {
    if (!dateIsValid(values.date)) return errors('Bugungi yoki undan keyingi sanani tanlang.');
    result = await db.prepare(`
      INSERT INTO bookings (code, tour_id, tour_title, tour_translations, date, people, customer, phone, total, sample, created_at)
      SELECT ?, t.id, t.title, ${translations}, ?, ?, ?, ?, ${total}, t.sample, ?
      FROM tours t
      WHERE t.id = ? AND t.published = 1 AND t.price = ? AND t.sample = ? AND t.price_mode != 'request'
        AND NOT EXISTS (SELECT 1 FROM departures d WHERE d.tour_id = t.id AND d.date >= ?)
      ON CONFLICT(code) DO NOTHING
    `).bind(
      code, values.date, people, values.customer, values.phone, people, now(),
      id, Number(postedPrice), Number(sample), today(),
    ).run();
  }

  if (result.meta.changes === 0) {
    // A retry of the same form resolves to the original booking.
    const prior = await db.prepare('SELECT 1 FROM bookings WHERE code = ? AND tour_id = ?').bind(code, id).first();
    if (!prior) {
      if (values.departure) {
        const departure = await db.prepare(`SELECT d.date, ${remainingSql} AS remaining FROM departures d WHERE d.id = ? AND d.tour_id = ?`)
          .bind(values.departure, id).first();
        if (!departure || departure.date < today()) return errors('Bu sana endi mavjud emas. Boshqa sanani tanlang.', 409);
        if (departure.remaining <= 0) return errors('Bu sanada joylar to‘lgan. Boshqa sanani tanlang.', 409);
        if (departure.remaining < people) {
          return errors(`${translate(language, 'Bu sanada bo‘sh joy yetarli emas. Qolgan joylar')}: ${departure.remaining}.`, 409);
        }
      } else if ((await upcomingDepartures(db, id)).length) {
        return errors('Safar sanasini tanlang.', 409);
      }
      return errors('Turpaket yangilandi. Narxni tekshirib, qayta yuboring.', 409);
    }
  }
  return redirect(localizedPath(`/bron/${code}`, language));
}

async function homePage(db, url, language, contactState, status = 200) {
  await ensureCatalog(db);
  const requested = url.searchParams.get('tur');
  const category = inEnum(categoryNames, requested) ? requested : 'domestic';
  const [rows, media] = await Promise.all([
    list(db.prepare('SELECT * FROM tours WHERE published = 1 ORDER BY sort_order, created_at DESC')),
    homeMedia(db),
  ]);
  const tours = rows.map((tour) => localizeTour(tour, language));
  const featured = tours.filter((tour) => tour.featured);
  const slides = (featured.length ? featured : tours).slice(0, 8);
  return html(home(tours, { category, media, slides, contactState, language }), status);
}

async function saveMessage(db, url, form, language) {
  const values = {
    name: clean(form, 'name', messageLimits.name),
    reply_to: clean(form, 'reply_to', messageLimits.reply),
    message: clean(form, 'message', messageLimits.message),
  };
  // Bots fill the hidden field; answer as if it worked and store nothing.
  if (clean(form, 'website', 200)) return redirect(localizedPath('/?yuborildi=1#aloqa', language));
  const replyDigits = values.reply_to.replace(/\D/g, '').length;
  let error;
  if (values.name.length < 2 || values.name.length > messageLimits.name) error = 'Ismingizni kiriting.';
  else if (values.reply_to.length > messageLimits.reply || !(emailIsValid(values.reply_to) || (replyDigits >= 7 && replyDigits <= 15))) {
    error = 'Telefon raqami yoki emailingizni kiriting.';
  } else if (values.message.length < 10 || values.message.length > messageLimits.message) error = 'Xabar matnini yozing (10–2000 belgi).';
  if (error) return homePage(db, url, language, { values, error }, 400);

  await db.prepare(`
    INSERT INTO contact_messages (topic, name, reply_to, message, language, created_at) VALUES ('murojaat', ?, ?, ?, ?, ?)
  `).bind(values.name, values.reply_to, values.message, language, now()).run();
  return redirect(localizedPath('/?yuborildi=1#aloqa', language));
}

const groupTours = (db) => list(db.prepare(`
  SELECT id, title, translations FROM tours
  WHERE published = 1 AND (category = 'education' OR price_mode = 'request') ORDER BY sort_order, created_at DESC
`));

async function saveGroupRequest(db, url, form, language) {
  const values = {
    tour: clean(form, 'tour', 64),
    organization: clean(form, 'organization', 150),
    leader: clean(form, 'leader', 100),
    participants: clean(form, 'participants', 4),
    travel_date: clean(form, 'travel_date', 10),
    phone: clean(form, 'phone', 32),
    email: clean(form, 'email', 120),
    message: clean(form, 'message', 1500),
  };
  const fromTour = clean(form, 'origin', 4) === 'tour' && ID_RE.test(values.tour);
  const done = fromTour ? localizedPath(`/turlar/${values.tour}?sorov=1#guruh-sorovi`, language)
    : localizedPath('/guruh-sorovi?yuborildi=1', language);
  if (clean(form, 'website', 200)) return redirect(done);

  const tour = values.tour && ID_RE.test(values.tour)
    ? await db.prepare('SELECT id, title FROM tours WHERE id = ? AND published = 1').bind(values.tour).first() : null;
  let error;
  if (values.tour && !tour) error = 'Dasturni ro‘yxatdan tanlang.';
  else if (values.organization.length < 2 || values.organization.length > 150) error = 'Ta’lim muassasasi yoki tashkilot nomini kiriting.';
  else if (values.leader.length < 2 || values.leader.length > 100) error = 'Guruh rahbarining ismini kiriting.';
  else if (!inRange(values.participants, 1, 1000)) error = 'Qatnashchilar soni 1 dan 1000 gacha bo‘lishi kerak.';
  else if (!dateIsValid(values.travel_date)) error = 'Taxminiy sana bugundan keyin bo‘lishi kerak.';
  else if (!phoneIsValid(values.phone)) error = 'Telefon raqamini to‘g‘ri formatda kiriting.';
  else if (values.email && (values.email.length > 120 || !emailIsValid(values.email))) error = 'Email manzilini tekshiring.';
  else if (values.message.length > 1500) error = 'Izohni qisqartiring (1500 belgigacha).';
  if (error) {
    if (fromTour && tour) {
      return showTour(db, url, tour.id, { language, status: 400, group: { values, error } });
    }
    const tours = (await groupTours(db)).map((item) => localizeTour(item, language));
    return html(groupRequestPage({ tours, values, error, language, today: today() }), 400);
  }

  await db.prepare(`
    INSERT INTO group_requests (tour_id, tour_title, organization, leader, phone, email, participants, travel_date, message, language, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    tour?.id ?? null, tour?.title ?? '', values.organization, values.leader, values.phone, values.email,
    Number(values.participants), values.travel_date, values.message, language, now(),
  ).run();
  return redirect(done);
}

async function bookingPage(db, code, language, { reviewState, status = 200 } = {}) {
  const booking = await findBooking(db, code);
  if (!booking) return notFound('Bu bron kodi topilmadi.', language);
  const [departure, review, payment] = await Promise.all([
    booking.departure_id ? db.prepare('SELECT time, meeting_point FROM departures WHERE id = ?').bind(booking.departure_id).first() : null,
    db.prepare('SELECT status FROM reviews WHERE booking_code = ?').bind(booking.code).first(),
    !booking.sample && !booking.paid && booking.status !== 'cancelled' ? paymentSettings(db) : null,
  ]);
  return html(bookingResult({ ...booking, tour_title: bookingTitle(booking, language) }, payment, language, {
    departure,
    review,
    reviewState,
    canReview: booking.status === 'confirmed' && booking.date <= today(),
  }), status);
}

async function reviewPhotos(form, { consent }) {
  const files = form.getAll('photos').filter(hasFile);
  if (files.length > MAX_REVIEW_PHOTOS) return { error: '3 tagacha surat yuklash mumkin.' };
  if (files.length && !consent) return { error: 'Suratlarni e’lon qilish uchun rozilik belgisini qo‘ying.' };
  const uploads = [];
  for (const file of files) {
    const upload = await readUpload(file);
    if (upload.error) return { error: upload.error };
    uploads.push(upload);
  }
  return { uploads };
}

async function saveReview(env, code, form, language) {
  const db = env.DB;
  const booking = await findBooking(db, code);
  if (!booking) return notFound('Bu bron kodi topilmadi.', language);
  const values = { name: clean(form, 'name', 80), text: clean(form, 'text', 800), consent: form.has('consent') };
  const back = localizedPath(`/bron/${booking.code}#fikr`, language);
  if (booking.status !== 'confirmed' || booking.date > today()) return redirect(back);
  if (await db.prepare('SELECT 1 FROM reviews WHERE booking_code = ?').bind(booking.code).first()) return redirect(back);

  const invalid = (error) => bookingPage(db, booking.code, language, { reviewState: { values, error }, status: 400 });
  if (values.name.length < 2 || values.name.length > 80) return invalid('Ismingizni kiriting.');
  if (values.text.length < 10 || values.text.length > 800) return invalid('Fikringizni yozing (10–800 belgi).');
  const { uploads, error } = await reviewPhotos(form, values);
  if (error) return invalid(error);
  const photos = [];
  for (const upload of uploads) photos.push(await storeUpload(env, upload));
  const result = await db.prepare(`
    INSERT INTO reviews (tour_id, booking_code, name, text, photos, photo_consent, status, created_at)
    SELECT ?, ?, ?, ?, ?, ?, 'pending', ? WHERE EXISTS (SELECT 1 FROM tours WHERE id = ?)
      AND NOT EXISTS (SELECT 1 FROM reviews WHERE booking_code = ?)
  `).bind(
    booking.tour_id, booking.code, values.name, values.text, JSON.stringify(photos), Number(values.consent), now(),
    booking.tour_id, booking.code,
  ).run();
  if (!result.meta.changes) await removeMedia(env, ...photos);
  return redirect(back);
}

// ---------- Admin ----------

async function adminDenial(request, env, access) {
  const allowed = String(env.UNISTAY_ADMIN_EMAIL ?? '').trim().toLowerCase();
  if (env.UNISTAY_ADMIN_AUTH === 'cloudflare-access') {
    const error = await cloudflareAdminAccessError(request, env, allowed, access);
    return error ? html(infoPage('Admin panel', error, { admin: true }), 403) : null;
  }
  const signedIn = Boolean(request.headers.get('oai-authenticated-user-id'));
  const actual = request.headers.get('oai-authenticated-user-email')?.trim().toLowerCase();
  if (allowed && signedIn && actual === allowed) return null;
  return html(infoPage(
    'Admin panel', signedIn ? 'Bu ChatGPT hisobida admin panelga kirish huquqi yo‘q.' : 'Turpaketlarni boshqarish uchun ChatGPT hisobingiz orqali kiring.',
    { admin: true, signIn: !signedIn },
  ), signedIn ? 403 : 401);
}

const adminCounts = (db) => db.prepare(`
  SELECT
    (SELECT count(*) FROM bookings WHERE status = 'pending') AS bookings,
    (SELECT count(*) FROM group_requests WHERE status = 'new') AS groups,
    (SELECT count(*) FROM reviews WHERE status = 'pending') AS reviews,
    (SELECT count(*) FROM contact_messages WHERE handled = 0) AS messages
`).first();

const featuredCount = async (db) => (await db.prepare('SELECT count(*) AS n FROM tours WHERE featured = 1 AND published = 1').first()).n;

function pageNumber(value) {
  return value && inRange(value, 1, 1000000) ? Number(value) : 1;
}

async function adminDepartures(db, tourId) {
  const rows = await list(db.prepare(`
    SELECT d.*,
      coalesce(sum(CASE WHEN b.status = 'confirmed' THEN b.people END), 0) AS confirmed,
      coalesce(sum(CASE WHEN b.status = 'pending' THEN b.people END), 0) AS pending
    FROM departures d LEFT JOIN bookings b ON b.departure_id = d.id
    WHERE d.tour_id = ? GROUP BY d.id ORDER BY d.date, d.time
  `).bind(tourId));
  return rows.map((row) => ({ ...row, remaining: row.seats - row.confirmed }));
}

async function tourEditor(db, id, { error, notice, status = 200 } = {}) {
  const tour = await db.prepare('SELECT * FROM tours WHERE id = ?').bind(id).first();
  if (!tour) return notFound('Bu turpaket topilmadi.');
  const [departures, counts] = await Promise.all([adminDepartures(db, id), adminCounts(db)]);
  return html(adminTourForm({ tour, departures, counts, error, notice, today: today() }), status);
}

async function saveTour(env, id, form) {
  const db = env.DB;
  const isNew = id === 'yangi';
  const tour = isNew ? undefined : await db.prepare('SELECT * FROM tours WHERE id = ?').bind(id).first();
  if (!isNew && !tour) return notFound();
  const text = Object.fromEntries(Object.entries(tourTextLimits).map(([key, limit]) => [key, clean(form, key, limit)]));
  const servicesParsed = Object.fromEntries(Object.keys(serviceNames).map((key) => [key, {
    status: clean(form, `service_${key}`, 10),
    note: clean(form, `service_${key}_note`, SERVICE_NOTE_LIMIT),
  }]));
  const values = {
    ...text,
    category: clean(form, 'category', 15),
    days: clean(form, 'days', 2),
    price: clean(form, 'price', 10),
    price_mode: clean(form, 'price_mode', 10),
    sort_order: clean(form, 'sort_order', 4) || '0',
    sample: form.has('sample'),
    published: form.has('published'),
    featured: form.has('featured'),
    illustration: form.has('illustration'),
    servicesParsed,
  };
  const limits = Object.entries(tourTextLimits);
  const translations = Object.fromEntries(['en', 'de'].map((language) => {
    const existing = translatedTourFields(tour, language);
    return [language, Object.fromEntries(limits.map(([key, limit]) => {
      const name = `${language}_${key}`;
      return [key, form.has(name) ? clean(form, name, limit) : existing[key] ?? ''];
    }))];
  }));
  const counts = await adminCounts(db);
  const departures = tour ? await adminDepartures(db, id) : [];
  const invalid = (error) => html(adminTourForm({ tour, values, translations, error, counts, departures, today: today() }), 400);

  if (requiredTourText.some((key) => !values[key])) return invalid('Nom, manzil, qisqa tavsif va sayohat dasturini to‘ldiring.');
  if (limits.some(([key, limit]) => values[key].length > limit)) return invalid('Matnni qisqartiring: ba’zi maydonlar juda uzun.');
  if (Object.values(translations).some((content) => limits.some(([key, limit]) => content[key].length > limit))) {
    return invalid('Tarjima maydonlaridagi matnni qisqartiring.');
  }
  if (!inEnum(categoryNames, values.category)) return invalid('Turpaket bo‘limini tanlang.');
  if (!inRange(values.days, 1, 30)) return invalid('Davomiylik 1 dan 30 kungacha bo‘lishi kerak.');
  if (!inEnum(priceModes, values.price_mode)) return invalid('Narx turini tanlang.');
  if (values.price_mode === 'request') values.price = inRange(values.price, 1000, 1000000000) ? values.price : '0';
  else if (!inRange(values.price, 1000, 1000000000)) return invalid('Narx 1 000 dan 1 000 000 000 so‘mgacha bo‘lishi kerak.');
  if (!inRange(values.sort_order, 0, 9999)) return invalid('Tartib raqami 0 dan 9999 gacha bo‘lishi kerak.');
  if (Object.values(servicesParsed).some((service) => !inEnum(serviceStates, service.status) || service.note.length > SERVICE_NOTE_LIMIT)) {
    return invalid('Xizmatlar holatini tanlang va izohni qisqartiring.');
  }

  // Check both files before storing either.
  const uploads = {};
  for (const name of ['photo', 'background']) {
    const file = form.get(name);
    if (!hasFile(file)) continue;
    const upload = await readUpload(file);
    if (upload.error) return invalid(`${name === 'photo' ? 'Kartochka rasmi' : 'Reklama rasmi'}: ${upload.error}`);
    uploads[name] = upload;
  }
  const image = uploads.photo ? await storeUpload(env, uploads.photo) : form.has('remove_photo') ? '' : tour?.image ?? '';
  const background = uploads.background ? await storeUpload(env, uploads.background)
    : form.has('remove_background') ? '' : tour?.background ?? '';

  const services = JSON.stringify(Object.fromEntries(Object.entries(servicesParsed)
    .filter(([, service]) => service.status !== 'none' || service.note)));
  const fields = [
    values.title, values.category, values.location, Number(values.days), Number(values.price), values.price_mode,
    values.audience, values.summary, values.itinerary, values.included, values.excluded, services, image, background,
    Number(values.illustration), Number(values.sample), Number(values.published), Number(values.featured),
    Number(values.sort_order), JSON.stringify(translations),
  ];
  const columns = 'title, category, location, days, price, price_mode, audience, summary, itinerary, included, excluded, services, image, background, illustration, sample, published, featured, sort_order, translations';
  let tourId = id;
  if (isNew) {
    tourId = crypto.randomUUID();
    await db.prepare(`INSERT INTO tours (${columns}, id, created_at) VALUES (${columns.split(',').map(() => '?').join(', ')}, ?, ?)`)
      .bind(...fields, tourId, now()).run();
  } else {
    await db.prepare(`UPDATE tours SET ${columns.split(', ').map((column) => `${column} = ?`).join(', ')} WHERE id = ?`)
      .bind(...fields, id).run();
    await removeMedia(env, ...[tour.image !== image && tour.image, tour.background !== background && tour.background]);
  }
  return redirect(`/admin/turlar/${tourId}?saqlandi=1`);
}

async function saveDeparture(db, { tourId, departureId, form }) {
  const values = {
    date: clean(form, 'date', 10),
    time: clean(form, 'time', 5),
    meeting_point: clean(form, 'meeting_point', 150),
    seats: clean(form, 'seats', 3),
  };
  if (departureId) {
    const departure = await db.prepare('SELECT tour_id FROM departures WHERE id = ?').bind(departureId).first();
    if (!departure) return notFound('Bu sana topilmadi.');
    tourId = departure.tour_id;
    if (form.has('delete')) {
      const used = await db.prepare("SELECT count(*) AS n FROM bookings WHERE departure_id = ? AND status != 'cancelled'").bind(departureId).first();
      if (used.n) return tourEditor(db, tourId, { status: 409, error: 'Bu sanada faol bronlar bor. Avval ularni bekor qiling yoki sanani tahrirlang.' });
      await db.prepare('DELETE FROM departures WHERE id = ?').bind(departureId).run();
      return redirect(`/admin/turlar/${tourId}?saqlandi=1#sanalar`);
    }
  } else if (!await db.prepare('SELECT 1 FROM tours WHERE id = ?').bind(tourId).first()) {
    return notFound('Bu turpaket topilmadi.');
  }
  const invalid = (error) => tourEditor(db, tourId, { error, status: 400 });
  if (departureId ? !dateFormatIsValid(values.date) : !dateIsValid(values.date)) return invalid('Safar sanasi bugundan oldin bo‘lmasin.');
  if (values.time && !TIME_RE.test(values.time)) return invalid('Jo‘nash vaqtini SS:DD ko‘rinishida kiriting.');
  if (values.meeting_point.length > 150) return invalid('Yig‘ilish joyini qisqartiring.');
  if (!inRange(values.seats, 1, 500)) return invalid('Joylar soni 1 dan 500 gacha bo‘lishi kerak.');

  if (departureId) {
    const result = await db.prepare(`
      UPDATE departures SET date = ?, time = ?, meeting_point = ?, seats = ?
      WHERE id = ? AND ? >= coalesce((SELECT sum(people) FROM bookings WHERE departure_id = ? AND status = 'confirmed'), 0)
    `).bind(values.date, values.time, values.meeting_point, Number(values.seats), departureId, Number(values.seats), departureId).run();
    if (!result.meta.changes) return invalid('Joylar soni tasdiqlangan bronlardagi kishilar sonidan kam bo‘lmasin.');
    await db.prepare('UPDATE bookings SET date = ? WHERE departure_id = ?').bind(values.date, departureId).run();
  } else {
    await db.prepare('INSERT INTO departures (id, tour_id, date, time, meeting_point, seats, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .bind(crypto.randomUUID(), tourId, values.date, values.time, values.meeting_point, Number(values.seats), now()).run();
  }
  return redirect(`/admin/turlar/${tourId}?saqlandi=1#sanalar`);
}

async function bookingsPage(db, page, { notice, error, status = 200 } = {}) {
  const [bookings, counts] = await Promise.all([
    list(db.prepare(`
      SELECT b.*, d.time AS departure_time, d.seats AS departure_seats,
        (SELECT coalesce(sum(b2.people), 0) FROM bookings b2 WHERE b2.departure_id = b.departure_id AND b2.status = 'confirmed') AS departure_taken
      FROM bookings b LEFT JOIN departures d ON d.id = b.departure_id
      ORDER BY b.created_at DESC, b.code DESC LIMIT ? OFFSET ?
    `).bind(PER_PAGE + 1, (page - 1) * PER_PAGE)),
    adminCounts(db),
  ]);
  return html(adminBookings(bookings.slice(0, PER_PAGE), { page, hasNext: bookings.length > PER_PAGE, notice, error, counts }), status);
}

async function updateBooking(db, code, form) {
  const status = clean(form, 'status', 12);
  const page = pageNumber(clean(form, 'page', 7));
  if (!inEnum(statusNames, status)) return bookingsPage(db, page, { error: 'Bron uchun mavjud holatlardan birini tanlang.', status: 400 });
  // Confirming takes seats from the departure; the check and the change are one statement.
  const result = await db.prepare(`
    UPDATE bookings SET status = ?, paid = CASE WHEN sample = 1 THEN 0 ELSE ? END
    WHERE code = ? AND (
      ? != 'confirmed' OR status = 'confirmed' OR departure_id IS NULL
      OR people <= (SELECT ${remainingSql} FROM departures d WHERE d.id = bookings.departure_id)
    )
  `).bind(status, Number(form.has('paid')), code, status).run();
  if (!result.meta.changes) {
    const booking = await db.prepare(`
      SELECT b.people, (SELECT ${remainingSql} FROM departures d WHERE d.id = b.departure_id) AS remaining
      FROM bookings b WHERE b.code = ?
    `).bind(code).first();
    if (!booking) return notFound('Bu bron topilmadi.');
    return bookingsPage(db, page, {
      status: 409,
      error: booking.remaining === null ? `${code}: bu bronning safar sanasi o‘chirilgan.`
        : `${code} tasdiqlanmadi: sanada ${Math.max(booking.remaining, 0)} ta bo‘sh joy qoldi, bronda ${booking.people} kishi. Joylar sonini oshiring yoki boshqa bronni bekor qiling.`,
    });
  }
  return redirect(`/admin?bolim=bronlar&sahifa=${page}&saqlandi=1`);
}

async function reviewsPage(db, page, { notice, error, values, status = 200 } = {}) {
  const [reviews, tours, counts] = await Promise.all([
    list(db.prepare(`
      SELECT * FROM reviews ORDER BY CASE status WHEN 'pending' THEN 0 WHEN 'approved' THEN 1 ELSE 2 END, created_at DESC, id DESC
      LIMIT ? OFFSET ?
    `).bind(PER_PAGE + 1, (page - 1) * PER_PAGE)),
    list(db.prepare('SELECT id, title FROM tours ORDER BY category, sort_order, title')),
    adminCounts(db),
  ]);
  return html(adminReviews(reviews.slice(0, PER_PAGE).map((review) => ({ ...review, photos: parsePhotos(review.photos) })), {
    tours, page, hasNext: reviews.length > PER_PAGE, notice, error, values, counts,
  }), status);
}

async function adminReview(env, id, form) {
  const db = env.DB;
  const page = pageNumber(clean(form, 'page', 7));
  const tourId = clean(form, 'tour', 64);
  const tourExists = ID_RE.test(tourId) && await db.prepare('SELECT 1 FROM tours WHERE id = ?').bind(tourId).first();
  if (id === 'yangi') {
    const values = { tour: tourId, name: clean(form, 'name', 80), text: clean(form, 'text', 800), consent: form.has('consent') };
    const invalid = (error) => reviewsPage(db, 1, { error, values, status: 400 });
    if (!tourExists) return invalid('Turpaketni tanlang.');
    if (values.name.length < 2 || values.name.length > 80) return invalid('Sayohatchi ismini kiriting.');
    if (values.text.length < 10 || values.text.length > 800) return invalid('Fikr matnini yozing (10–800 belgi).');
    const { uploads, error } = await reviewPhotos(form, values);
    if (error) return invalid(error);
    const photos = [];
    for (const upload of uploads) photos.push(await storeUpload(env, upload));
    await db.prepare(`
      INSERT INTO reviews (tour_id, name, text, photos, photo_consent, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)
    `).bind(tourId, values.name, values.text, JSON.stringify(photos), Number(values.consent), form.has('approve') ? 'approved' : 'pending', now()).run();
    return redirect('/admin?bolim=fikrlar&saqlandi=1');
  }
  const review = await db.prepare('SELECT photos FROM reviews WHERE id = ?').bind(Number(id)).first();
  if (!review) return notFound('Bu fikr topilmadi.');
  if (form.has('delete')) {
    await db.prepare('DELETE FROM reviews WHERE id = ?').bind(Number(id)).run();
    await removeMedia(env, ...parsePhotos(review.photos));
    return redirect(`/admin?bolim=fikrlar&sahifa=${page}&saqlandi=1`);
  }
  const status = clean(form, 'status', 10);
  if (!inEnum(reviewStatuses, status) || !tourExists) return reviewsPage(db, page, { error: 'Turpaket va holatni tanlang.', status: 400 });
  await db.prepare('UPDATE reviews SET status = ?, tour_id = ? WHERE id = ?').bind(status, tourId, Number(id)).run();
  return redirect(`/admin?bolim=fikrlar&sahifa=${page}&saqlandi=1`);
}

async function homeMediaPage(db, { notice, error, status = 200 } = {}) {
  const [media, counts, featured] = await Promise.all([homeMedia(db), adminCounts(db), featuredCount(db)]);
  return html(adminHomeMedia(media, { notice, error, counts, featured }), status);
}

async function saveMediaSlot(env, slot, form) {
  const db = env.DB;
  const media = await homeMedia(db);
  const old = media[slot];
  if (form.has('remove')) {
    media[slot] = '';
  } else {
    const file = form.get('file');
    if (!hasFile(file)) return homeMediaPage(db, { error: 'Faylni tanlang.', status: 400 });
    const upload = await readUpload(file, homeMediaSlots[slot].kind);
    if (upload.error) return homeMediaPage(db, { error: `${homeMediaSlots[slot].label}: ${upload.error}`, status: 400 });
    media[slot] = await storeUpload(env, upload);
  }
  await saveHomeMedia(db, media);
  if (old && old !== media[slot]) await removeMedia(env, old);
  return redirect('/admin?bolim=bosh&saqlandi=1');
}

async function savePayment(db, form) {
  const values = { recipient: clean(form, 'recipient', 150), account: clean(form, 'account', 150), note: clean(form, 'note', 700) };
  if (values.recipient.length > 150 || values.account.length > 150 || values.note.length > 700
    || (Boolean(values.recipient) !== Boolean(values.account)) || (values.note && !values.recipient)) {
    return html(adminPayment({
      values, counts: await adminCounts(db),
      error: 'Qabul qiluvchi va hisob raqamini birga kiriting yoki barcha maydonni bo‘sh qoldiring.',
    }), 400);
  }
  await db.prepare(`
    INSERT INTO site_settings (key, value) VALUES ('payment', ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value
  `).bind(JSON.stringify(values)).run();
  return redirect('/admin?bolim=tolov&saqlandi=1');
}

async function adminRoute(env, url, form) {
  const db = env.DB;
  const [, , collection, id, extra] = url.pathname.split('/');
  const notice = url.searchParams.has('saqlandi') ? 'O‘zgarishlar saqlandi.' : undefined;
  if (!form && collection === 'bronlar' && id === 'bildirishnoma' && extra === undefined) {
    const counts = await db.prepare(`
      SELECT
        (SELECT coalesce(max(rowid), 0) FROM bookings) AS latest,
        (SELECT count(*) FROM bookings WHERE status = 'pending') AS pending,
        (SELECT coalesce(max(id), 0) FROM group_requests) AS latestGroup,
        (SELECT count(*) FROM group_requests WHERE status = 'new') AS groups,
        (SELECT count(*) FROM reviews WHERE status = 'pending') AS reviews
    `).first();
    return reply(JSON.stringify(counts), 200, { 'Content-Type': 'application/json; charset=utf-8' });
  }
  if (!collection || collection === 'turlar') await ensureCatalog(db);

  if (form) {
    if (collection === 'turlar' && ID_RE.test(id ?? '') && extra === undefined) return saveTour(env, id, form);
    if (collection === 'turlar' && ID_RE.test(id ?? '') && id !== 'yangi' && extra === 'sana') return saveDeparture(db, { tourId: id, form });
    if (extra !== undefined) return notFound();
    if (collection === 'sanalar' && ID_RE.test(id ?? '')) return saveDeparture(db, { departureId: id, form });
    if (collection === 'tolov' && id === undefined) return savePayment(db, form);
    if (collection === 'bronlar' && CODE_RE.test(id ?? '')) return updateBooking(db, id, form);
    if (collection === 'bosh' && inEnum(homeMediaSlots, id ?? '')) return saveMediaSlot(env, id, form);
    if (collection === 'fikrlar' && (id === 'yangi' || NUMBER_RE.test(id ?? ''))) return adminReview(env, id, form);
    if (collection === 'guruhlar' && NUMBER_RE.test(id ?? '')) {
      const status = clean(form, 'status', 10);
      if (!inEnum(groupStatuses, status)) return notFound();
      const result = await db.prepare('UPDATE group_requests SET status = ? WHERE id = ?').bind(status, Number(id)).run();
      if (!result.meta.changes) return notFound('Bu so‘rov topilmadi.');
      return redirect(`/admin?bolim=guruhlar&sahifa=${pageNumber(clean(form, 'page', 7))}&saqlandi=1`);
    }
    if (collection === 'murojaatlar' && NUMBER_RE.test(id ?? '')) {
      const result = await db.prepare('UPDATE contact_messages SET handled = ? WHERE id = ?')
        .bind(Number(form.has('handled')), Number(id)).run();
      if (!result.meta.changes) return notFound('Bu xabar topilmadi.');
      return redirect(`/admin?bolim=murojaatlar&sahifa=${pageNumber(clean(form, 'page', 7))}&saqlandi=1`);
    }
    return notFound();
  }
  if (extra !== undefined) return notFound();

  if (collection === 'turlar' && ID_RE.test(id ?? '')) {
    if (id !== 'yangi') return tourEditor(db, id, { notice });
    const category = url.searchParams.get('bolim');
    return html(adminTourForm({
      values: {
        category: inEnum(categoryNames, category) ? category : 'domestic', days: 1, published: true,
        price_mode: category === 'education' ? 'request' : 'person', sort_order: 0,
      },
      counts: await adminCounts(db),
      today: today(),
    }));
  }
  if (collection) return notFound();

  const section = url.searchParams.get('bolim');
  const page = pageNumber(url.searchParams.get('sahifa'));
  if (section === 'bronlar') return bookingsPage(db, page, { notice });
  if (section === 'fikrlar') return reviewsPage(db, page, { notice });
  if (section === 'bosh') return homeMediaPage(db, { notice });
  if (section === 'tolov') return html(adminPayment({ values: await paymentSettings(db) ?? {}, notice, counts: await adminCounts(db) }));
  if (section === 'guruhlar') {
    const [requests, counts] = await Promise.all([
      list(db.prepare(`
        SELECT * FROM group_requests ORDER BY CASE status WHEN 'new' THEN 0 ELSE 1 END, created_at DESC, id DESC LIMIT ? OFFSET ?
      `).bind(PER_PAGE + 1, (page - 1) * PER_PAGE)),
      adminCounts(db),
    ]);
    return html(adminGroups(requests.slice(0, PER_PAGE), { page, hasNext: requests.length > PER_PAGE, notice, counts }));
  }
  if (section === 'murojaatlar') {
    const [messages, counts] = await Promise.all([
      list(db.prepare('SELECT * FROM contact_messages ORDER BY handled, created_at DESC, id DESC LIMIT ? OFFSET ?')
        .bind(PER_PAGE + 1, (page - 1) * PER_PAGE)),
      adminCounts(db),
    ]);
    return html(adminMessages(messages.slice(0, PER_PAGE), { page, hasNext: messages.length > PER_PAGE, notice, counts }));
  }
  const [tours, counts, featured] = await Promise.all([
    list(db.prepare(`
      SELECT t.*,
        (SELECT min(d.date) FROM departures d WHERE d.tour_id = t.id AND d.date >= ?) AS next_date,
        (SELECT count(*) FROM departures d WHERE d.tour_id = t.id AND d.date >= ?) AS upcoming
      FROM tours t ORDER BY t.sort_order, t.created_at DESC
    `).bind(today(), today())),
    adminCounts(db),
    featuredCount(db),
  ]);
  return html(adminTours(tours, { notice, counts, featured }));
}

// Largest body each form may send.
function bodyLimit(path) {
  if (path.startsWith('/admin/turlar/') && !path.endsWith('/sana')) return 2 * MAX_PHOTO + MAX_FORM;
  if (path.startsWith('/admin/bosh/')) return MAX_AUDIO + MAX_FORM;
  if (path === '/admin/fikrlar/yangi' || /^\/bron\/[^/]+\/fikr$/.test(path)) return MAX_REVIEW_PHOTOS * MAX_PHOTO + MAX_FORM;
  return MAX_FORM;
}

async function handle(request, env, ctx) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/$/, '') || '/';
  const method = request.method;
  const language = languageFor(url);
  if (!['GET', 'HEAD', 'POST'].includes(method)) return reply('Method not allowed', 405, { Allow: 'GET, HEAD, POST' });
  const isAdmin = path === '/admin' || path.startsWith('/admin/');

  if (method !== 'POST' && path.startsWith('/assets/')) return assetResponse(request, path);
  if (method !== 'POST' && path.startsWith('/media/')) return mediaResponse(request, env, path);
  if (method !== 'POST' && (path === '/termiz-xarita' || path.startsWith('/termiz-xarita/'))) return termezMap(request, url, path);

  if (method === 'POST') {
    const origin = request.headers.get('Origin');
    // Our referrer policy can omit the origin of a same-origin browser form.
    const sameOriginForm = origin === 'null' && request.headers.get('Sec-Fetch-Site') === 'same-origin';
    if (origin !== url.origin && !sameOriginForm) {
      return html(infoPage('So‘rov rad etildi', 'Formani Unistay sahifasidan qayta yuboring.', { language }), 403);
    }
  }
  if (isAdmin) {
    const denial = await adminDenial(request, env, ctx?.access);
    if (denial) return denial;
  }

  let form;
  if (method === 'POST') {
    const limit = bodyLimit(path);
    if (Number(request.headers.get('content-length')) > limit) {
      const message = limit > MAX_FORM ? 'Fayllar hajmi juda katta. Rasmni 5 MB, MP3 ni 16 MB gacha kichraytirib qayta yuklang.' : 'Formani tekshirib, qayta yuboring.';
      return html(infoPage('Fayl juda katta', message, { language: isAdmin ? 'uz' : language }), 413);
    }
    try {
      form = await request.formData();
    } catch {
      return html(infoPage('Forma o‘qilmadi', 'Ma’lumotlarni qayta yuboring.', { language }), 400);
    }
  }

  url.pathname = path;
  if (isAdmin) return adminRoute(env, url, form);

  const db = env.DB;
  if (path === '/' && !form) return homePage(db, url, language, { sent: url.searchParams.has('yuborildi') });
  if (path === '/murojaat' && form) return saveMessage(db, url, form, language);
  if (path === '/joylar' && !form) return html(placesCatalog(language));

  if (path === '/guruh-sorovi') {
    await ensureCatalog(db);
    if (form) return saveGroupRequest(db, url, form, language);
    const tours = (await groupTours(db)).map((tour) => localizeTour(tour, language));
    const values = { tour: url.searchParams.get('tur') ?? '' };
    return html(groupRequestPage({ tours, values, sent: url.searchParams.has('yuborildi'), language, today: today() }));
  }

  if (path === '/bron-holati') {
    if (!form) return html(lookupPage({ language }));
    const code = clean(form, 'code', 32).toUpperCase();
    if (await findBooking(db, code)) return redirect(localizedPath(`/bron/${code}`, language));
    return html(lookupPage({ code, language, error: 'Bu kod bilan bron topilmadi. Kodni tekshirib qayta kiriting.' }), 404);
  }

  const itinerary = path.match(/^\/turlar\/([a-z0-9-]{1,64})(\/bron)?$/);
  if (itinerary) {
    await ensureCatalog(db);
    if (!form && !itinerary[2]) return showTour(db, url, itinerary[1], { language });
    if (form && itinerary[2]) return saveBooking(db, url, itinerary[1], form, language);
  }

  const bookingPath = path.match(/^\/bron\/([A-Z0-9-]{1,32})(\/fikr)?$/);
  if (bookingPath) {
    if (!form && !bookingPath[2]) return bookingPage(db, bookingPath[1], language);
    if (form && bookingPath[2]) return saveReview(env, bookingPath[1], form, language);
  }
  return notFound(undefined, language);
}

export default {
  async fetch(request, env, ctx) {
    try {
      const response = await handle(request, env, ctx);
      return request.method === 'HEAD' ? new Response(null, response) : response;
    } catch (error) {
      console.error('Unistay request failed', error instanceof Error ? error.message : 'Unknown error');
      return html(infoPage('Vaqtinchalik xatolik', 'Bir ozdan so‘ng qayta urinib ko‘ring.', { language: languageFor(new URL(request.url)) }), 500);
    }
  },
};
