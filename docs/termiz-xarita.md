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

Koordinatalar va ish vaqti/narxlar taxminiy — faylning oxiridagi ro‘yxat bo‘yicha tekshiring.

## Rasmlar

Rasmlarni `termiz-xarita/images/` papkasiga qo‘ying (nomlari shu papkadagi `README.md`da).
Build ularni `/termiz-xarita/images/` manzilida tarqatadi.

## Saytdagi joyi

- Bosh sahifadagi “Ichki turizm” bo‘limida xarita banneri.
- `termiz-6-yonalish` turpaketi (migratsiya `drizzle/0004_termiz_map_tour.sql`) sahifasida
  xarita iframe ko‘rinishida joylashgan.
- Termiz ziyorati, Qadimiy Termiz, Termizning buddaviy merosi va Kampirtepa–Qirq qiz sahifalarida
  xaritadagi tegishli yo‘nalishga havola bor (`worker/views.js` → `tourMaps`).

Xarita sahifasi tashqi manbalardan (unpkg.com, Google Fonts, xarita plitkalari, OSRM) foydalanadi,
shuning uchun `worker/index.js` unga alohida Content-Security-Policy beradi.

## TerDUdan boshlanadigan bir kunlik xarita

Ichki turizm banneri hamda Qadimiy Termiz va termiz-6-yonalish sahifalaridagi xarita
`/termiz-xarita/?tour=terdu` orqali `termiz-xarita/terdu.html` faylini ochadi.
`tour`, `start` va `places` birinchi skriptda. Saytning nemischa sahifasida inglizcha xarita ochiladi.
Boshqa turpaketlarning alohida manzil havolalari avvalgi xaritada qoladi.

## Termiz shahar xaritasi

`/termiz-xaritasi` sahifasi turpaketdagi atlas va suratlarni ishlatadi.
`web/city.js` faylida joylar, guruhlar, manbalar va tasviriy animatsiya bor.
Xarita ma’lumotlari © OpenStreetMap ishtirokchilari (ODbL), Geofabrik Uzbekistan
va OpenFreeMap. Belgilar majmua ichidagi ayrim qismlarni ham ko‘rsatadi.
Transport harakati sun’iy. Foydalanuvchi joylashuvi olinmaydi.
