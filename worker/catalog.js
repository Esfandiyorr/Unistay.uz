import { surxondaryoTours } from './surxondaryo-tours.js';
import { previous3dSummary, previousTermezItinerary, termezLiveTour } from './termez-tour.js';
import { programTours, sampleTourDetails } from './catalog-programs.js';

export const sampleTours = [
  {
    id: 'boysun', title: 'Boysun tog‘lari', category: 'domestic', location: 'Boysun',
    days: 2, price: 790000, image: '',
    summary: 'Tog‘ yo‘llari, qadimiy qishloqlar va Surxonning o‘ziga xos mehmondo‘stligi.',
    itinerary: '1-kun · Boysun markazi, mahalliy bozor va hunarmandlar bilan tanishuv.\n2-kun · Tog‘ etagidagi sayr va manzarali to‘xtash joylari.',
    included: 'Mahalliy gid\nMarshrut bo‘yicha transport\nBir kecha mehmon uyida',
  },
  {
    id: 'termiz', title: 'Qadimiy Termiz', category: 'domestic', location: 'Termiz',
    days: 1, price: 390000, image: '',
    summary: 'Sulton Saodat majmuasi va Termiz arxeologiya muzeyi orqali tarixga sayohat.',
    itinerary: 'Ertalab · Sulton Saodat me’moriy majmuasiga tashrif.\nKunduzi · Termiz arxeologiya muzeyi va shahar bo‘ylab sayr.',
    included: 'Mahalliy gid\nMarshrut bo‘yicha transport',
  },
  {
    id: 'sangardak', title: 'Sangardak sharsharasi', category: 'domestic', location: 'Sariosiyo',
    days: 1, price: 450000, image: '',
    summary: 'Sariosiyoning yashil darasi, salqin sharshara va tabiat qo‘ynida hordiq.',
    itinerary: 'Ertalab · Sangardak qishlog‘iga yo‘l.\nKunduzi · Sharshara tomon piyoda yurish va tabiat qo‘ynida dam olish.',
    included: 'Mahalliy gid\nMarshrut bo‘yicha transport',
  },
  {
    id: 'istanbul', title: 'Istanbul va Bosfor', category: 'international', location: 'Istanbul, Turkiya',
    days: 4, price: 4890000, image: '',
    summary: 'Sultonahmet, eski bozorlar va ikki qit’a orasidagi Bosfor manzaralari.',
    itinerary: '1-kun · Istanbulga yetib kelish.\n2-kun · Sultonahmet maydoni va tarixiy markaz.\n3-kun · Bosfor bo‘yida sayr va Misr bozori.\n4-kun · Erkin vaqt va qaytish.',
    included: 'Mehmonxonada 3 kecha\nShahar bo‘ylab ekskursiya\nAeroport transferi',
  },
  {
    id: 'tbilisi', title: 'Tbilisi va Mtsxeta', category: 'international', location: 'Tbilisi, Gruziya',
    days: 4, price: 4290000, image: '',
    summary: 'Tbilisining eski mahallalari, Kavkaz manzaralari va Mtsxetaning tarixiy markazi.',
    itinerary: '1-kun · Tbilisiga yetib kelish.\n2-kun · Eski Tbilisi va Narikala tepaligi.\n3-kun · Mtsxetaga bir kunlik sayohat.\n4-kun · Erkin vaqt va qaytish.',
    included: 'Mehmonxonada 3 kecha\nEkskursiya va gid\nAeroport transferi',
  },
];

const expansionKey = 'catalog_surxondaryo_expanded';
// The six-site Termez tour with the route map. It is added once, so it stays deleted or
// edited if the admin changes it later.
const termezKey = 'catalog_termiz_live';
// Guide services, education trips and price details for the sample tours.
const programsKey = 'catalog_programs';
const seedIncluded = new Map([...sampleTours, ...surxondaryoTours].map((tour) => [tour.id, tour.included]));
const featuredIds = new Set(['termiz-6-yonalish', 'boysun', 'istanbul', 'tbilisi']);

export async function ensureCatalog(db) {
  const { results } = await db.prepare("SELECT key FROM site_settings WHERE key IN ('catalog_seeded', ?, ?, ?)")
    .bind(expansionKey, termezKey, programsKey).all();
  const done = new Set(results.map(({ key }) => key));
  if (done.has(expansionKey) && done.has(termezKey) && done.has(programsKey)) return;
  const tours = [];
  if (!done.has(expansionKey)) {
    if (!done.has('catalog_seeded')) tours.push(...sampleTours.map((tour, index) => ({ ...tour, sortOrder: index + 1 })));
    tours.push(...surxondaryoTours.map((tour, index) => ({
      ...tour, category: 'domestic', sortOrder: sampleTours.length + index + 1,
    })));
  }
  if (!done.has(termezKey)) tours.push(termezLiveTour);
  if (!done.has(programsKey)) tours.push(...programTours.map((tour, index) => ({ ...tour, sortOrder: 100 + index })));
  const createdAt = new Date().toISOString();
  const inserts = tours.map((tour) => db.prepare(`
    INSERT INTO tours
      (id, title, category, location, days, price, price_mode, audience, summary, itinerary, included, services,
        image, sample, published, featured, sort_order, created_at, translations)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1, ?, ?, ?, ?)
    ON CONFLICT(id) DO NOTHING
  `).bind(
    tour.id, tour.title, tour.category, tour.location, tour.days, tour.price, tour.price_mode ?? 'person',
    tour.audience ?? '', tour.summary, tour.itinerary, tour.included, JSON.stringify(tour.services ?? {}),
    tour.image ?? '', Number(featuredIds.has(tour.id)), tour.sortOrder, createdAt,
    tour.translations ? JSON.stringify(tour.translations) : null,
  ));
  // A row added by the first version of migration 0004 and never edited gets the current text.
  const refresh = done.has(termezKey) ? [] : [db.prepare(`
    UPDATE tours SET summary = ?, itinerary = ?, included = ?, translations = ?
    WHERE id = ? AND itinerary = ?
  `).bind(
    termezLiveTour.summary, termezLiveTour.itinerary, termezLiveTour.included,
    JSON.stringify(termezLiveTour.translations), termezLiveTour.id, previousTermezItinerary,
  )];
  const details = done.has(programsKey) ? [] : [
    // The service list repeats the seed "included" lines, so an unedited seed text is dropped.
    ...Object.entries(sampleTourDetails).map(([id, extra]) => db.prepare(`
      UPDATE tours SET services = ?, excluded = ?,
        included = CASE WHEN included = ? THEN '' ELSE included END,
        translations = CASE WHEN included = ? AND translations IS NOT NULL
          THEN json_remove(translations, '$.en.included', '$.de.included') ELSE translations END
      WHERE id = ? AND sample = 1 AND services = '{}'
    `).bind(JSON.stringify(extra.services), extra.excluded ?? '', seedIncluded.get(id) ?? null, seedIncluded.get(id) ?? null, id)),
    db.prepare('UPDATE tours SET summary = ?, included = ?, translations = ? WHERE id = ? AND summary = ?').bind(
      termezLiveTour.summary, termezLiveTour.included, JSON.stringify(termezLiveTour.translations),
      termezLiveTour.id, previous3dSummary,
    ),
  ];
  await db.batch([
    ...refresh,
    ...inserts,
    ...details,
    db.prepare("INSERT INTO site_settings (key, value) VALUES ('catalog_seeded', '1'), (?, '1'), (?, '1'), (?, '1') ON CONFLICT(key) DO NOTHING")
      .bind(expansionKey, termezKey, programsKey),
  ]);
}
