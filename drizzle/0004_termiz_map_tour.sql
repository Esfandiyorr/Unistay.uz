-- Add the one-day Termez tour that opens the live 3D map (/termiz-xarita/?tour=jonli).
-- worker/catalog.js adds the same row at runtime (worker/termez-tour.js), so this migration is optional.
-- Existing rows are left untouched, so edits made in the admin panel are kept.
INSERT INTO `tours` (`id`, `title`, `category`, `location`, `days`, `price`, `summary`, `itinerary`, `included`, `image`, `translations`, `sample`, `published`, `sort_order`, `created_at`)
VALUES ('termiz-6-yonalish', 'Termiz bo‘ylab: 6 ta tarixiy yo‘nalish', 'domestic', 'Termiz', 1, 590000, 'Termiz ota, Sulton Saodat, Qirqqiz, Fayoztepa, Qoratepa va Zurmala — bir kunda. Yo‘lni jonli 3D xaritada oldindan ko‘ring.', '09:00 · Mehmonxonadan jo‘nash.
09:20 · Qirqqiz qal’asi.
10:15 · Sulton Saodat majmuasi.
11:40 · Zurmala minorasi.
12:30 · Fayoztepa buddaviylik monastiri.
13:30 · Tushlik.
14:40 · Qoratepa (chegara zonasi, oldindan ruxsatnoma bilan).
15:50 · Termiz ota — Al-Hakim at-Termiziy ziyoratgohi.
17:35 · Mehmonxonaga qaytish. Vaqtlar taxminiy; yodgorlik chiptalari alohida to‘lanadi.', 'Mehmonxonadan olib ketish va qaytarish
Mahalliy gid
Jonli 3D xarita va soatma-soat sayohat rejasi', '/assets/termiz-xarita.webp', '{"en":{"title":"Termez in a Day: 6 Historic Sites","location":"Termez","summary":"Termiz Ota, Sultan Saodat, Kyrk Kyz, Fayaz Tepe, Kara Tepe and Zurmala in one day. Preview the route on a live 3D map.","itinerary":"09:00 · Leave the hotel.\n09:20 · Kyrk Kyz Fortress.\n10:15 · Sultan Saodat Ensemble.\n11:40 · Zurmala Stupa.\n12:30 · Fayaz Tepe Buddhist monastery.\n13:30 · Lunch.\n14:40 · Kara Tepe (border zone, permit arranged in advance).\n15:50 · Termiz Ota — shrine of Al-Hakim at-Termizi.\n17:35 · Back at the hotel. Times are approximate; site admission is paid separately.","included":"Hotel pick-up and drop-off\nLocal guide\nLive 3D map and hour-by-hour plan"},"de":{"title":"Termiz an einem Tag: 6 historische Orte","location":"Termiz","summary":"Termiz Ota, Sultan Saodat, Kyrk Kyz, Fayaz Tepe, Kara Tepe und Zurmala an einem Tag. Die Route vorab auf einer Live-3D-Karte ansehen.","itinerary":"09:00 · Abfahrt vom Hotel.\n09:20 · Festung Kyrk Kyz.\n10:15 · Ensemble Sultan Saodat.\n11:40 · Stupa Zurmala.\n12:30 · Buddhistisches Kloster Fayaz Tepe.\n13:30 · Mittagessen.\n14:40 · Kara Tepe (Grenzzone, Genehmigung im Voraus).\n15:50 · Termiz Ota – Heiligtum von Al-Hakim at-Termizi.\n17:35 · Rückkehr zum Hotel. Zeiten sind Richtwerte; Eintritte werden separat bezahlt.","included":"Abholung und Rückfahrt zum Hotel\nOrtskundige Reiseleitung\nLive-3D-Karte und Stundenplan"}}', 1, 1, 0, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
ON CONFLICT(`id`) DO NOTHING;
