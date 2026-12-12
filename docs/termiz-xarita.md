# Termiz jonli 3D xaritasi

`termiz-xarita/index.html` — `termiz-6-yonalish` turpaketining jonli 3D xaritasi. Saytda
`/termiz-xarita/` manzilida ochiladi; turpaket sahifasida esa iframe ichida (`?embed=1`) turadi.
Turpaket kartochkasida “Jonli 3D xarita” belgisi bor (`worker/views.js` → `liveMapTours`).

## Nima ko‘rinadi

MapLibre GL JS 5 (unpkg, SRI bilan), API kalitsiz manbalar:

- Yer shari ko‘rinishidan Termizga uchib tushish, osmon va atmosfera, relyef (AWS Terrain Tiles),
  Esri sun’iy yo‘ldosh tasviri;
- yengil bulutlar va ularning yerdagi soyasi, yo‘llarda mashinalar, obidalar atrofida odamlar —
  bular badiiy animatsiya, real vaqt ma’lumoti emas;
- “Sayohatni boshlash”: mikroavtobus mehmonxonadan (shahar markazidan) `KUNLIK_REJA` tartibida har
  bir obidaga yo‘l bo‘ylab boradi; har bir to‘xtashda surat, vaqt va tarix kartochkasi chiqadi.
  Yo‘llar brauzerda OSRM namoyish serveridan olinadi (ishlamasa, to‘g‘ri chiziq qoladi);
- 3D/2D, aylanish, bulutlar va yozuvlar tugmalari, UZ/EN (`?lang=en`), to‘liq ekran.

## Tahrirlash

Faylning boshidagi birinchi `<script>` blokida: `BOSHLANISH`, `JOYLAR` (nom, davr, koordinata,
tarix, fakt, ish vaqti, suratlar), `KUNLIK_REJA`, `SOZLAMALAR` va suratlar mualliflari
(`RASM_MANBALARI`). Ikkinchi blokdagi `JONLI` obyektida mashina va odamlar soni, relyef balandligi,
sayohat tezligi va bron havolasi.

Obidalar koordinatalari ochiq manbalardan olingan (manbasi har birining yonida). Boshlanish nuqtasi
(shahar markazi), ish vaqti va narxlar taxminiy. Tartib yoki vaqt o‘zgarsa, `worker/termez-tour.js`
dagi turpaket dasturini ham yangilang.

Suratlar `termiz-xarita/images/*.webp` — Wikimedia Commons’dan, CC litsenziyasi bilan; muallif va
litsenziya xaritadagi “Suratlar va xarita manbalari” oynasida ko‘rinadi.

## Tezlik haqida

- Mashinalar, odamlar va mikroavtobus xarita ma’lumoti sifatida emas, xarita ustidagi alohida
  kanvasga chiziladi. Kanvas xarita chizilgan zahoti xuddi shu kamera bilan yangilanadi; kamera
  joyida tursa, xaritaning o‘zi qayta chizilmaydi.
- Obidalar belgilarida MapLibre’ning relyef ostida qolish tekshiruvi o‘chirilgan (`yengilBelgi`):
  u har harakatda GPU’dan piksel o‘qib, kadrni to‘xtatar edi. Bu `maplibre-gl@5.24.1` ichki
  funksiyasiga tayanadi — kutubxona versiyasini yangilasangiz, shu joyni tekshiring.
- Xarita piksel zichligi 2 bilan cheklangan, panellarda `backdrop-filter` ishlatilmaydi.

## Turpaket va sayt

Turpaketning o‘zi `worker/termez-tour.js`da. `worker/catalog.js` uni saytga bir marta qo‘shadi
(`site_settings` → `catalog_termiz_live`), shuning uchun migratsiyani qo‘lda ishga tushirish shart
emas. Admin panelda narx yoki matn o‘zgartirilsa yoki tur o‘chirilsa, u qayta tiklanmaydi.
`drizzle/0004_termiz_map_tour.sql` xuddi shu qatorni qo‘shadi (ixtiyoriy).

Xarita sahifasi tashqi manbalardan (unpkg.com, Google Fonts, Esri, AWS, OSRM) foydalanadi, shuning
uchun `worker/index.js` unga alohida Content-Security-Policy beradi.

Barcha rasmlar Worker ichiga joylanadi: bepul Cloudflare tarifida Worker siqilgan holda 3 MB dan
oshmasligi kerak (hozir taxminan 2 MB). Yangi surat qo‘shishdan oldin uni kichraytiring.
