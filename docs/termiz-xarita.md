# Termiz interaktiv xaritasi

`termiz-xarita/index.html` — Termizdagi 6 ta turistik yo‘nalish uchun mustaqil sahifa
(Leaflet, OpenStreetMap va Esri sun’iy yo‘ldosh qatlami, UZ/EN). Uni brauzerda to‘g‘ridan-to‘g‘ri
ochish ham, saytda `/termiz-xarita/` manzilida ko‘rish ham mumkin.

## Tahrirlash

Barcha ma’lumotlar faylning boshidagi birinchi `<script>` blokida:

- `YONALISHLAR` — joylar: nom, davr, koordinata, tashrif vaqti, narx, tarix, fakt, rasmlar;
- `BOSHLANISH` — sayohat boshlanadigan joy (mehmonxona);
- `KUNLIK_REJA` — “Barcha yo‘nalishlar” marshruti tartibi va tushlik;
- `SOZLAMALAR` — boshlanish vaqti, o‘rtacha tezlik, telefon, yo‘l xizmati;
- `UMUMIY_MASLAHATLAR`, `ZIYORAT_ODOBI`, `MATN` — maslahatlar va interfeys matnlari.

Obidalar koordinatalari ochiq manbalardan olingan (manbasi har birining yonida va faylning oxiridagi
ro‘yxatda). Boshlanish nuqtasi (shahar markazi), ish vaqti va narxlar taxminiy — tekshirib turing.

## Rasmlar

Rasmlarni `termiz-xarita/images/` papkasiga qo‘ying (nomlari shu papkadagi `README.md`da).
Build ularni `/termiz-xarita/images/` manzilida tarqatadi.

## Saytdagi joyi

- Bosh sahifadagi “Ichki turizm” bo‘limida xarita banneri.
- `termiz-6-yonalish` turpaketi sahifasida jonli 3D xarita turadi (pastdagi bo‘lim); 2D xarita
  va to‘liq reja bitta tugma orqali ochiladi. Turpaket kartochkasida “Jonli 3D xarita” belgisi bor.
- Termiz ziyorati, Qadimiy Termiz, Termizning buddaviy merosi va Kampirtepa–Qirq qiz sahifalarida
  xaritadagi tegishli yo‘nalishga havola bor (`worker/views.js` → `tourMaps`).

Xarita sahifasi tashqi manbalardan (unpkg.com, Google Fonts, xarita plitkalari, OSRM) foydalanadi,
shuning uchun `worker/index.js` unga alohida Content-Security-Policy beradi.

## Jonli 3D xarita (`termiz-6-yonalish` turpaketi)

`/termiz-xarita/?tour=jonli` → `termiz-xarita/jonli.html`. MapLibre GL JS 5 (unpkg, SRI bilan):

- Yer shari ko‘rinishidan Termizga uchib tushish, osmon va atmosfera, relyef (AWS Terrain Tiles),
  Esri sun’iy yo‘ldosh tasviri — API kalit kerak emas;
- yengil bulutlar va ularning yerdagi soyasi, yo‘llarda harakatlanayotgan mashinalar,
  obidalar atrofida yuradigan odamlar — bular badiiy animatsiya, real vaqt ma’lumoti emas;
- “Sayohatni boshlash”: mikroavtobus mehmonxonadan (shahar markazidan) `index.html`dagi
  `KUNLIK_REJA` tartibida har bir obidaga yo‘l bo‘ylab boradi; har bir to‘xtashda surat, vaqt
  va tarix kartochkasi chiqadi. Yo‘llar brauzerda OSRM namoyish serveridan olinadi;
- 3D/2D, aylanish, bulutlar va yozuvlar tugmalari, UZ/EN (`?lang=en`), `?embed=1` — sayt ichida.

Joylar, reja va suratlar mualliflari (`RASM_MANBALARI`) faylning boshidagi birinchi `<script>`
blokida, `index.html` bilan bir xil koordinata va vaqtlar bilan — birini o‘zgartirsangiz, ikkinchisini
ham o‘zgartiring. `JONLI` obyektida mashina va odamlar soni, relyef balandligi, sayohat tezligi,
bron havolasi. WebGL bo‘lmagan qurilmalarda 2D xaritaga havola ko‘rsatiladi.

Suratlar `termiz-xarita/images/*.webp` — Wikimedia Commons’dan, CC litsenziyasi bilan;
muallif va litsenziya xaritadagi “Suratlar va xarita manbalari” oynasida ko‘rinadi.

Turpaketning o‘zi `worker/termez-tour.js`da. `worker/catalog.js` uni saytga bir marta qo‘shadi
(`site_settings` → `catalog_termiz_live`), shuning uchun migratsiyani qo‘lda ishga tushirish shart
emas. Admin panelda narx yoki matn o‘zgartirilsa yoki tur o‘chirilsa, u qayta tiklanmaydi.
`drizzle/0004_termiz_map_tour.sql` xuddi shu qatorni qo‘shadi (ixtiyoriy).

Barcha rasmlar Worker ichiga joylanadi: bepul Cloudflare tarifida Worker siqilgan holda 3 MB dan
oshmasligi kerak (hozir taxminan 2 MB). Yangi surat qo‘shishdan oldin uni kichraytiring.
