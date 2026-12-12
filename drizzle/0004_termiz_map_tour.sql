-- Add the one-day Termez tour that is shown on the interactive map (/termiz-xarita/).
-- Existing rows are left untouched, so edits made in the admin panel are kept.
INSERT INTO `tours` (`id`, `title`, `category`, `location`, `days`, `price`, `summary`, `itinerary`, `included`, `image`, `translations`, `sample`, `published`, `sort_order`, `created_at`)
VALUES ('termiz-6-yonalish', 'Termiz bo‘ylab: 6 ta tarixiy yo‘nalish', 'domestic', 'Termiz', 1, 590000, 'Termiz ota, Sulton Saodat, Qirqqiz, Fayoztepa, Qoratepa va Zurmala — bir kunda. Interaktiv xarita, yo‘l chizig‘i va soatma-soat reja bilan.', '09:00 · Mehmonxonadan jo‘nash va Qirqqiz qal’asi.
10:20 · Sulton Saodat majmuasi.
11:45 · Zurmala minorasi.
12:35 · Fayoztepa buddaviylik monastiri.
13:35 · Tushlik.
14:45 · Qoratepa (chegara zonasi, oldindan ruxsatnoma bilan).
15:55 · Termiz ota — Al-Hakim at-Termiziy ziyoratgohi.
17:45 · Mehmonxonaga qaytish. Vaqtlar taxminiy; yodgorlik chiptalari alohida to‘lanadi.', 'Mehmonxonadan olib ketish va qaytarish
Mahalliy gid
Interaktiv xarita va soatma-soat sayohat rejasi', '/assets/termiz-xarita.webp', '{"en": {"title": "Termez in a Day: 6 Historic Sites", "location": "Termez", "summary": "Termiz Ota, Sultan Saodat, Kyrk Kyz, Fayaz Tepe, Kara Tepe and Zurmala in one day, with an interactive map, the route and an hour-by-hour plan.", "itinerary": "09:00 · Leave the hotel; Kyrk Kyz Fortress.\n10:20 · Sultan Saodat Ensemble.\n11:45 · Zurmala Stupa.\n12:35 · Fayaz Tepe Buddhist monastery.\n13:35 · Lunch.\n14:45 · Kara Tepe (border zone, permit arranged in advance).\n15:55 · Termiz Ota — shrine of Al-Hakim at-Termizi.\n17:45 · Back at the hotel. Times are approximate; site admission is paid separately.", "included": "Hotel pick-up and drop-off\nLocal guide\nInteractive map and hour-by-hour plan"}, "de": {"title": "Termiz an einem Tag: 6 historische Orte", "location": "Termiz", "summary": "Termiz Ota, Sultan Saodat, Kyrk Kyz, Fayaz Tepe, Kara Tepe und Zurmala an einem Tag – mit interaktiver Karte, Route und Stundenplan.", "itinerary": "09:00 · Abfahrt vom Hotel; Festung Kyrk Kyz.\n10:20 · Ensemble Sultan Saodat.\n11:45 · Stupa Zurmala.\n12:35 · Buddhistisches Kloster Fayaz Tepe.\n13:35 · Mittagessen.\n14:45 · Kara Tepe (Grenzzone, Genehmigung im Voraus).\n15:55 · Termiz Ota – Heiligtum von Al-Hakim at-Termizi.\n17:45 · Rückkehr zum Hotel. Zeiten sind Richtwerte; Eintritte werden separat bezahlt.", "included": "Abholung und Rückfahrt zum Hotel\nOrtskundige Reiseleitung\nInteraktive Karte und Stundenplan"}}', 1, 1, 0, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
ON CONFLICT(`id`) DO NOTHING;
