// One-day Termez tour with the 2D route map (worker/termez-map.js).
// Stop order and times match the stops in worker/termez-map.js; update them together.
// catalog.js adds this row once; later edits are made in the admin panel.

export const termezLiveTour = {
  id: 'termiz-6-yonalish',
  title: 'Termiz bo‘ylab: 6 ta tarixiy yo‘nalish',
  category: 'domestic',
  location: 'Termiz',
  days: 1,
  price: 590000,
  image: '',
  sortOrder: 0,
  summary: 'Termiz ota, Sulton Saodat, Qirqqiz, Fayoztepa, Qoratepa va Zurmala — bir kunda. Yo‘lni xaritada oldindan ko‘ring.',
  itinerary: [
    '09:00 · Mehmonxonadan jo‘nash.',
    '09:20 · Qirqqiz qal’asi.',
    '10:15 · Sulton Saodat majmuasi.',
    '11:40 · Zurmala minorasi.',
    '12:30 · Fayoztepa buddaviylik monastiri.',
    '13:30 · Tushlik.',
    '14:40 · Qoratepa (chegara zonasi, oldindan ruxsatnoma bilan).',
    '15:50 · Termiz ota — Al-Hakim at-Termiziy ziyoratgohi.',
    '17:35 · Mehmonxonaga qaytish. Vaqtlar taxminiy; yodgorlik chiptalari alohida to‘lanadi.',
  ].join('\n'),
  included: 'Mehmonxonadan olib ketish va qaytarish\nMahalliy gid\nMarshrut xaritasi va soatma-soat sayohat rejasi',
  translations: {
    en: {
      title: 'Termez in a Day: 6 Historic Sites',
      location: 'Termez',
      summary: 'Termiz Ota, Sultan Saodat, Kyrk Kyz, Fayaz Tepe, Kara Tepe and Zurmala in one day. Preview the route on the map.',
      itinerary: [
        '09:00 · Leave the hotel.',
        '09:20 · Kyrk Kyz Fortress.',
        '10:15 · Sultan Saodat Ensemble.',
        '11:40 · Zurmala Stupa.',
        '12:30 · Fayaz Tepe Buddhist monastery.',
        '13:30 · Lunch.',
        '14:40 · Kara Tepe (border zone, permit arranged in advance).',
        '15:50 · Termiz Ota — shrine of Al-Hakim at-Termizi.',
        '17:35 · Back at the hotel. Times are approximate; site admission is paid separately.',
      ].join('\n'),
      included: 'Hotel pick-up and drop-off\nLocal guide\nRoute map and hour-by-hour plan',
    },
    de: {
      title: 'Termiz an einem Tag: 6 historische Orte',
      location: 'Termiz',
      summary: 'Termiz Ota, Sultan Saodat, Kyrk Kyz, Fayaz Tepe, Kara Tepe und Zurmala an einem Tag. Die Route vorab auf der Karte ansehen.',
      itinerary: [
        '09:00 · Abfahrt vom Hotel.',
        '09:20 · Festung Kyrk Kyz.',
        '10:15 · Ensemble Sultan Saodat.',
        '11:40 · Stupa Zurmala.',
        '12:30 · Buddhistisches Kloster Fayaz Tepe.',
        '13:30 · Mittagessen.',
        '14:40 · Kara Tepe (Grenzzone, Genehmigung im Voraus).',
        '15:50 · Termiz Ota – Heiligtum von Al-Hakim at-Termizi.',
        '17:35 · Rückkehr zum Hotel. Zeiten sind Richtwerte; Eintritte werden separat bezahlt.',
      ].join('\n'),
      included: 'Abholung und Rückfahrt zum Hotel\nOrtskundige Reiseleitung\nRoutenkarte und Stundenplan',
    },
  },
};

// Uz itinerary written by the first version of migration 0004. If the row still has exactly this text,
// nobody edited it in the admin panel, so catalog.js refreshes it to the times above.
export const previousTermezItinerary = [
  '09:00 · Mehmonxonadan jo‘nash va Qirqqiz qal’asi.',
  '10:20 · Sulton Saodat majmuasi.',
  '11:45 · Zurmala minorasi.',
  '12:35 · Fayoztepa buddaviylik monastiri.',
  '13:35 · Tushlik.',
  '14:45 · Qoratepa (chegara zonasi, oldindan ruxsatnoma bilan).',
  '15:55 · Termiz ota — Al-Hakim at-Termiziy ziyoratgohi.',
  '17:45 · Mehmonxonaga qaytish. Vaqtlar taxminiy; yodgorlik chiptalari alohida to‘lanadi.',
].join('\n');

// Text written while the tour page showed the 3D map. Unedited rows get the 2D wording.
export const previous3dSummary = 'Termiz ota, Sulton Saodat, Qirqqiz, Fayoztepa, Qoratepa va Zurmala — bir kunda. Yo‘lni jonli 3D xaritada oldindan ko‘ring.';
