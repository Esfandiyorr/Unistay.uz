import { duration, languages, localizedPath, placesLanguages, translate } from './i18n.js';
import { placeGroups } from './places.js';
import { contact, messageLimits, messageTopics } from './contact.js';

export const categoryNames = { domestic: 'Ichki turizm', international: 'Tashqi turizm' };
export const catalogCategories = { ...categoryNames, guide: 'Gid xizmati' };
export const statusNames = { pending: 'Tasdiq kutilmoqda', confirmed: 'Tasdiqlangan', cancelled: 'Bekor qilingan' };
const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
const iconPaths = {
  down: '<path d="M12 5v14m-6-6 6 6 6-6"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  back: '<path d="M19 12H5m6 6-6-6 6-6"/>',
  pin: '<path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  ticket: '<path d="M4 5h16v4a3 3 0 0 0 0 6v4H4v-4a3 3 0 0 0 0-6Z"/><path d="M14 5v2m0 3v4m0 3v2"/>',
  mountain: '<path d="m3 19 7-13 4 7 2-4 5 10H3Zm4.5-8.5 2.5 2 2-2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3.5 12h17"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  wallet: '<path d="M3 6a2 2 0 0 1 2-2h12v4H5a2 2 0 0 1 0-4m-2 2v12a2 2 0 0 0 2 2h15v-6m0-2V8h-3"/><path d="M16 12h5v4h-5a2 2 0 0 1 0-4Z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 4H6a2 2 0 0 0-2 2v10"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  list: '<path d="M10 6h10M10 12h10M10 18h10M4 6h1m-1 6h1m-1 6h1"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  landmark: '<path d="m3 9 9-5 9 5M4 20h16M6 16V9m4 7V9m4 7V9m4 7V9M4 16h16"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  message: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/><path d="M8.5 10.5h7m-7 3h4"/>',
  send: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z"/>',
  map: '<path d="M9 4 3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5Z"/><path d="M9 4v13.5M15 6.5V20"/>',
};

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

export function icon(name, className = '') {
  return `<svg class="icon ${className}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
}

export const currency = (language) => language === 'uz' ? 'so‘m' : 'UZS';
export const money = (value, language = 'uz') => {
  const separator = { uz: '\u00A0', en: ',', de: '.' }[language];
  return `${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, separator)} ${currency(language)}`;
};
const readableDate = (value, language) => {
  const [year, month, day] = value.split('-');
  if (language === 'de') return `${day}.${month}.${year}`;
  if (language === 'en') {
    return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' })
      .format(new Date(`${value}T12:00:00Z`));
  }
  return `${Number(day)}-${months[Number(month) - 1]} ${year}`;
};
const lines = (value) => String(value).split('\n').map((line) => line.trim()).filter(Boolean);
const location = (tour, language) => tour.category === 'domestic' ? `${tour.location}, ${language === 'en' ? 'Surkhandarya' : 'Surxondaryo'}` : tour.location;
const sampleBadge = (label) => `<span class="tag tag--sample">${label}</span>`;

function brand(language) {
  const t = (text) => translate(language, text);
  return `<a href="${localizedPath('/', language)}" class="brand" aria-label="${t('Unistay bosh sahifasi')}">
    <img src="/assets/unistay.svg" alt="" width="42" height="42">
    <span>Unistay<span class="brand-dot">.</span></span>
  </a>`;
}

export function layout(title, body, { description, admin = false, language = 'uz', current = '/', languageChoices = languages } = {}) {
  const t = (text) => translate(language, text);
  const href = (path) => localizedPath(path, language);
  const languageNav = Object.entries(languageChoices).map(([key, label]) => `
    <a href="${escapeHtml(localizedPath(current, key))}" lang="${key}" hreflang="${key}"
      aria-label="${label}" ${key === language ? 'aria-current="true"' : ''}>${key.toUpperCase()}</a>`).join('');
  return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f9f6ef">
  <meta name="description" content="${escapeHtml(description || t('Unistay — Surxondaryo va xorij bo‘ylab turpaketlar va bronlash xizmati.'))}">
  <title>${escapeHtml(title)}</title>
  <link rel="icon" href="/assets/unistay.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/style.css?v=jonli">
  <script src="/assets/site.js?v=jonli" defer></script>
</head>
<body>
  <a href="#asosiy" class="skip-link">${t('Asosiy mazmunga o‘tish')}</a>
  <header class="site-header">
    <div class="wrap header-inner">
      ${brand(language)}
      <nav aria-label="${t('Asosiy menyu')}" class="main-nav">
        <a href="${href('/#turpaketlar')}">${t('Turpaketlar')}</a>
        <a href="${href('/joylar')}" ${current === '/joylar' ? 'aria-current="page"' : ''}>${t('Turistik joylar')}</a>
        <a href="${href('/#bronlash')}">${t('Bronlash tartibi')}</a>
        <a href="${href('/#aloqa')}">${t('Aloqa')}</a>
      </nav>
      <div class="header-tools">
      ${admin ? '' : `<nav class="language-nav" aria-label="${t('Til')}">${languageNav}</nav>`}
      <a class="button button--outline header-action" href="${href(admin ? '/' : '/bron-holati')}" aria-label="${admin ? 'Saytga qaytish' : t('Bron holati')}">
        ${icon(admin ? 'back' : 'ticket')} <span>${admin ? 'Saytga qaytish' : t('Bron holati')}</span>
      </a>
      </div>
    </div>
  </header>
  <main id="asosiy">${body}</main>
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <div>${brand(language)}<p>${t('Surxondaryo va xorij bo‘ylab sayohatlar.')}</p>
        <address class="footer-contact">
          <a href="${contact.phoneHref}">${icon('phone')} ${contact.phone}</a>
          <a href="mailto:${contact.email}">${icon('mail')} ${contact.email}</a>
        </address>
      </div>
      <nav aria-label="${t('Quyi menyu')}">
        <a href="${href('/#turpaketlar')}">${t('Turpaketlar')}</a>
        <a href="${href('/joylar')}">${t('Turistik joylar')}</a>
        <a href="${href('/bron-holati')}">${t('Bron holati')}</a>
        <a href="${href('/#aloqa')}">${t('Aloqa')}</a>
        <a href="/admin" class="footer-admin">${icon('lock')} ${t('Admin panel')}</a>
      </nav>
    </div>
  </footer>
</body>
</html>`;
}

// Tours that have a place on the interactive Termez maps (termiz-xarita/).
// live: the tour page embeds the live 3D map (jonli.html); embed: the 2D map in an iframe;
// otherwise a link to one route on the 2D map.
const tourMaps = {
  'termiz-6-yonalish': { live: true, embed: true, route: 'barchasi' },
  'termiz-ziyorat': { route: 'yonalish/termiz-ota' },
  termiz: { route: 'yonalish/sulton-saodat' },
  'termiz-buddaviy-meros': { route: 'yonalish/fayoztepa' },
  'kampirtepa-qirq-qiz': { route: 'yonalish/qirqqiz' },
};

function mapHref(route, language, embed = false) {
  const query = new URLSearchParams();
  if (language !== 'uz') query.set('lang', language);
  if (embed) query.set('embed', '1');
  const search = query.toString();
  return `/termiz-xarita/${search ? `?${search}` : ''}#${route}`;
}

function liveMapHref(language, embed = false) {
  const query = new URLSearchParams({ tour: 'jonli' });
  if (language !== 'uz') query.set('lang', language);
  if (embed) query.set('embed', '1');
  return `/termiz-xarita/?${query}`;
}

function liveMapBlock(map, language) {
  const t = (text) => translate(language, text);
  return `<section class="tour-map tour-map--live" aria-labelledby="tour-map-title">
      <div class="tour-map-head">
        <h2 id="tour-map-title"><span class="live-dot" aria-hidden="true"></span>${t('Jonli 3D xarita')}</h2>
        <div class="tour-map-actions">
          <a class="button button--outline" href="${escapeHtml(mapHref(map.route, language))}" target="_blank" rel="noopener">${t('2D xarita va to‘liq reja')}</a>
          <a class="button button--outline" href="${escapeHtml(liveMapHref(language))}" target="_blank" rel="noopener">${t('To‘liq ekranda ochish')} ${icon('arrow')}</a>
        </div>
      </div>
      <p class="category-copy">${t('Termizni tepadan, sun’iy yo‘ldosh ko‘rinishida tomosha qiling. «Sayohatni boshlash» tugmasini bosing: mikroavtobus mehmonxonadan yo‘lga chiqadi va har bir obidada to‘xtaydi.')}</p>
      <iframe class="tour-map-frame tour-map-frame--live" src="${escapeHtml(liveMapHref(language, true))}" title="${t('Jonli 3D xarita')}" loading="lazy" allow="fullscreen"></iframe>
    </section>`;
}

function mapBanner(language) {
  const t = (text) => translate(language, text);
  return `<a class="map-banner" href="${escapeHtml(mapHref('barchasi', language))}">
    <span class="map-banner-icon">${icon('map')}</span>
    <span class="map-banner-text">
      <strong>${t('Termiz interaktiv xaritasi')}</strong>
      <span>${t('6 ta tarixiy joy, yo‘l chizig‘i va soatma-soat sayohat rejasi bitta xaritada.')}</span>
    </span>
    <span class="map-banner-cta">${t('Xaritani ochish')} ${icon('arrow')}</span>
  </a>`;
}

function tourMapBlock(tour, language) {
  const map = tourMaps[tour.id];
  if (!map) return '';
  const t = (text) => translate(language, text);
  if (map.live) return liveMapBlock(map, language);
  if (map.embed) {
    return `<section class="tour-map" aria-labelledby="tour-map-title">
      <div class="tour-map-head">
        <h2 id="tour-map-title">${t('Interaktiv xarita va sayohat rejasi')}</h2>
        <a class="button button--outline" href="${escapeHtml(mapHref(map.route, language))}" target="_blank" rel="noopener">${t('To‘liq ekranda ochish')} ${icon('arrow')}</a>
      </div>
      <iframe class="tour-map-frame" src="${escapeHtml(mapHref(map.route, language, true))}" title="${t('Termiz interaktiv xaritasi')}" loading="lazy"></iframe>
    </section>`;
  }
  return `<a class="map-banner map-banner--compact" href="${escapeHtml(mapHref(map.route, language))}">
    <span class="map-banner-icon">${icon('map')}</span>
    <span class="map-banner-text">
      <strong>${t('Interaktiv xaritada ko‘rish')}</strong>
      <span>${t('Joy, yo‘l va soatma-soat reja Termiz xaritasida.')}</span>
    </span>
    <span class="map-banner-cta">${icon('arrow')}</span>
  </a>`;
}

function tourCard(tour, language) {
  const t = (text) => translate(language, text);
  return `<a class="tour-card" href="${localizedPath(`/turlar/${tour.id}`, language)}">
    <div class="card-image">
      <img src="${escapeHtml(tour.image)}" alt="" width="640" height="434" loading="lazy">
      ${tourMaps[tour.id]?.live ? `<span class="card-live"><span class="live-dot" aria-hidden="true"></span>${t('Jonli 3D xarita')}</span>` : ''}
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span>${icon('pin')}${escapeHtml(tour.location)}</span>
        <span>${icon('calendar')}${duration(tour.days, language)}</span>
      </div>
      <h3>${escapeHtml(tour.title)}</h3>
      <p>${escapeHtml(tour.summary)}</p>
      <div class="card-bottom">
        <div>
          ${tour.sample ? `<small class="price-label">${t('Taxminiy narx')}</small>` : ''}
          <strong>${money(tour.price, language)}</strong><span> / ${t('kishi')}</span>
        </div>
        <span class="card-arrow" aria-hidden="true">${icon('arrow')}</span>
      </div>
    </div>
  </a>`;
}

const guideServices = [
  { name: 'Termiz bo‘ylab shahar sayri', hours: '3 soatgacha', icon: 'pin', price: 420000,
    description: 'Termiz muzeyi yoki shahar markazi bo‘ylab qisqa ekskursiya.' },
  { name: 'Tarixiy obidalar bo‘ylab gid', hours: '6 soatgacha', icon: 'landmark', price: 650000,
    description: 'Fayoztepa, Sulton Saodat yoki Qirq qizdan tanlangan yo‘nalish.' },
  { name: 'Tog‘ va tabiat yo‘nalishlari', hours: '8 soatgacha', icon: 'mountain', price: 780000,
    description: 'Boysun, Darband yoki Sangardakda mahalliy gid hamrohligi.' },
];

function guideCatalog(language) {
  const t = (text) => translate(language, text);
  return `
    <p class="category-copy">${t('Surxondaryoda mahalliy gid bilan shahar, obidalar va tog‘ yo‘nalishlarini kashf eting.')}</p>
    <div class="tour-grid">
      ${guideServices.map((service) => `<article class="guide-service card-body">
        <div class="guide-service-meta"><span class="step-icon">${icon(service.icon)}</span><span>${icon('calendar')}${t(service.hours)}</span></div>
        <h3>${t(service.name)}</h3>
        <p>${t(service.description)}</p>
        <div class="card-bottom">
          <div><small class="price-label">${t('Taxminiy narx')}</small><strong>${money(service.price, language)}</strong><span> / ${t('guruh')}</span></div>
        </div>
      </article>`).join('')}
    </div>
    <p class="catalog-note">${t('Gid tarifi 1–6 kishilik guruh uchun. Transport va kirish chiptalari alohida to‘lanadi.')}</p>`;
}

function contactSection(language, { sent = false, values = {}, error } = {}) {
  const t = (text) => translate(language, text);
  const value = (name) => escapeHtml(values[name] ?? '');
  return `
    <section class="contact wrap" id="aloqa" aria-labelledby="contact-title">
      <div class="contact-intro">
        <p class="eyebrow"><span></span> ${t('MUROJAAT')}</p>
        <h2 id="contact-title">${t('Murojaat, savol va takliflar')}</h2>
        <p>${t('Savolingiz, taklifingiz yoki murojaatingiz bo‘lsa, qo‘ng‘iroq qiling, email yozing yoki shu formani yuboring. Tez orada javob beramiz.')}</p>
        <div class="contact-cards">
          <a class="contact-card" href="${contact.phoneHref}">
            <span class="step-icon">${icon('phone')}</span>
            <span><small>${t('Telefon')}</small><strong>${contact.phone}</strong><em>${t('Qo‘ng‘iroq qilish')} ${icon('arrow')}</em></span>
          </a>
          <a class="contact-card" href="mailto:${contact.email}?subject=Unistay">
            <span class="step-icon">${icon('mail')}</span>
            <span><small>${t('Email')}</small><strong>${contact.email}</strong><em>${t('Email yozish')} ${icon('arrow')}</em></span>
          </a>
        </div>
      </div>
      <div class="contact-form-card">
        <h3>${icon('message')} ${t('Xabar yuborish')}</h3>
        ${sent ? `<p class="notice" role="status">${icon('check')} ${t('Xabaringiz yuborildi. Rahmat! Tez orada siz bilan bog‘lanamiz.')}</p>` : ''}
        <form method="post" action="${escapeHtml(localizedPath('/murojaat', language))}" class="contact-form">
          ${alert(error && t(error))}
          <fieldset class="topic-choice">
            <legend>${t('Murojaat turi')}</legend>
            ${Object.entries(messageTopics).map(([key, label]) => `<label><input type="radio" name="topic" value="${key}" ${(values.topic ?? 'savol') === key ? 'checked' : ''}><span>${t(label)}</span></label>`).join('')}
          </fieldset>
          <div class="form-grid">
            <label>${t('Ismingiz')} <input required maxlength="${messageLimits.name}" name="name" autocomplete="name" value="${value('name')}"></label>
            <label>${t('Telefon yoki email')} <input required maxlength="${messageLimits.reply}" name="reply_to" autocomplete="tel" placeholder="+998 90 123 45 67" value="${value('reply_to')}"></label>
          </div>
          <label>${t('Xabaringiz')} <textarea required minlength="10" maxlength="${messageLimits.message}" name="message" rows="5">${value('message')}</textarea></label>
          <label class="visually-hidden" aria-hidden="true">Website <input name="website" tabindex="-1" autocomplete="off"></label>
          <button class="button button--primary" type="submit">${t('Yuborish')} ${icon('send')}</button>
        </form>
      </div>
    </section>`;
}

export function home(tours, category, language = 'uz', contactState = {}) {
  const t = (text) => translate(language, text);
  const current = category === 'domestic' ? '/' : `/?tur=${category}`;
  const categoryIcons = { domestic: 'mountain', international: 'globe', guide: 'compass' };
  const choices = Object.entries(catalogCategories).map(([key, title]) => `
    <a class="filter" data-filter="${key}" href="${escapeHtml(localizedPath(`/?tur=${key}#turpaketlar`, language))}" ${key === category ? 'aria-current="true"' : ''}>
      ${icon(categoryIcons[key])}${t(title)}
    </a>`).join('');
  const tourPanels = [
    ['domestic', 'Surxondaryoning tog‘lari, sharsharalari va tarixiy shaharlari.'],
    ['international', 'Xorij bo‘ylab sayohat yo‘nalishlari.'],
  ].map(([key, description]) => {
    const matches = tours.filter((tour) => tour.category === key);
    return `<div data-category-panel="${key}" ${key === category ? '' : 'hidden'}>
      <p class="category-copy">${t(description)}</p>
      ${key === 'domestic' ? mapBanner(language) : ''}
      <div class="tour-grid">
        ${matches.length ? matches.map((tour) => tourCard(tour, language)).join('') : `<p class="empty">${t('Bu bo‘limda hozircha turpaketlar yo‘q.')}</p>`}
      </div>
    </div>`;
  }).join('');
  const steps = [
    ['mountain', 'Turpaketni tanlang', 'Yo‘nalish, narx va safar dasturi bilan tanishing.'],
    ['calendar', 'Bron qiling', 'Safar sanasi va sayohatchilar sonini kiriting.'],
    ['ticket', 'Bron holatini kuzating', 'Kuzatuv kodini saqlang. Tur tasdiqlanganda holat shu yerda yangilanadi.'],
  ];
  return layout(t('Unistay — Surxondan dunyoga'), `
    <section class="hero wrap" aria-labelledby="hero-title">
      <img class="hero-image" src="/assets/boysun.webp" alt="" width="1600" height="1067" fetchpriority="high">
      <div class="hero-shade"></div>
      <div class="hero-content">
        <span class="hero-label">${icon('pin')} ${t('SAYOHAT VA BRONLASH')}</span>
        <h1 id="hero-title">${t('Surxondan')}<br><span>${t('dunyoga.')}</span></h1>
        <p>${t('Boysun tog‘laridan Bosfor sohillarigacha. Sayohatingizni tanlang va joyingizni bron qiling.')}</p>
        <a class="button button--hero" href="#turpaketlar">${t('Turpaketlarni ko‘rish')} ${icon('down')}</a>
      </div>
      <div class="hero-location"><span class="ornament">✦</span> Boysun · ${t('Illyustratsiya')}</div>
    </section>
    <section class="catalog wrap" id="turpaketlar" aria-labelledby="catalog-title">
      <div class="section-head">
        <div>
          <p class="eyebrow"><span></span> ${t('YO‘NALISHLAR')}</p>
          <h2 id="catalog-title">${t('Turpaketlar')}</h2>
        </div>
        <nav class="filters" aria-label="${t('Turpaket toifasi')}">${choices}</nav>
      </div>
      ${tourPanels}
      <div data-category-panel="guide" ${category === 'guide' ? '' : 'hidden'}>${guideCatalog(language)}</div>
    </section>
    <section class="guide wrap" id="bronlash" aria-labelledby="guide-title">
      <div class="guide-head"><p class="eyebrow"><span></span> ${t('BRONLASH')}</p><h2 id="guide-title">${t('Sayohatga uch qadam')}</h2></div>
      <ol class="step-grid">
        ${steps.map(([name, title, copy]) => `<li>
          <span class="step-icon">${icon(name)}</span>
          <h3>${t(title)}</h3><p>${t(copy)}</p>
        </li>`).join('')}
      </ol>
    </section>
    ${contactSection(language, contactState)}
  `, { language, current });
}

export function placesCatalog(language) {
  const t = (text) => translate(language, text);
  const title = t('Turistik joylar');
  const description = t('Surxondaryodagi tarixiy obidalar, tog‘lar va sharsharalar haqida o‘qing. Har bir joy uchun tashrifga oid tavsiya bor.');
  return layout(`${title} — Unistay`, `
    <div class="wrap inside places-page">
      <div class="places-intro">
        <div class="places-intro-copy">
          <h1>${title}</h1>
          <p>${description}</p>
          <div class="place-links">
            ${placeGroups.map((group) => `<a class="button button--outline" href="#${group.id}">${t(group.title)} ${icon('down')}</a>`).join('')}
          </div>
        </div>
        <img src="/assets/boysun.webp" alt="" width="1600" height="1067" fetchpriority="high">
      </div>
      ${placeGroups.map((group) => `
        <section class="place-group" id="${group.id}" aria-labelledby="${group.id}-title">
          <h2 id="${group.id}-title">${t(group.title)}</h2>
          <div class="tour-grid">
            ${group.places.map(({ [language]: place }) => `<article class="place-card card-body">
              <div class="card-meta"><span>${icon('pin')}${escapeHtml(place.location)}</span></div>
              <h3>${escapeHtml(place.name)}</h3>
              <p>${escapeHtml(place.description)}</p>
              <div class="place-tip">
                <strong>${t('Tashrif tavsiyasi')}</strong>
                <p>${escapeHtml(place.tip)}</p>
              </div>
            </article>`).join('')}
          </div>
        </section>
      `).join('')}
    </div>
  `, { description, language, current: '/joylar', languageChoices: placesLanguages });
}

export function alert(message) {
  return message ? `<p class="alert" role="alert">${escapeHtml(message)}</p>` : '';
}

function paymentInfo(payment, sample, language) {
  const t = (text) => translate(language, text);
  let content;
  if (sample) {
    content = `<p>${t('Bu namunaviy turpaket. Sinov broniga to‘lov talab qilinmaydi.')}</p>`;
  } else if (payment) {
    content = `<dl class="payment-details">
      <div><dt>${t('Qabul qiluvchi')}</dt><dd>${escapeHtml(payment.recipient)}</dd></div>
      <div><dt>${t('Hisob raqami yoki rekvizit')}</dt><dd>${escapeHtml(payment.account)}</dd></div>
    </dl>
    ${payment.note ? `<p class="multiline">${escapeHtml(payment.note)}</p>` : ''}
    <p class="fine-print">${t('Izohga bron kodini yozing. To‘lov tekshirilgach holat yangilanadi.')}</p>`;
  } else {
    content = `<p>${t('To‘lov rekvizitlari hali kiritilmagan. Bronni yuborishingiz mumkin.')}</p>`;
  }
  return `<div class="payment-info"><h3>${icon('wallet')}${t('To‘lov ma’lumotlari')}</h3>${content}</div>`;
}

export function tourDetail(tour, { payment, today, code, values = {}, error, language = 'uz' } = {}) {
  const t = (text) => translate(language, text);
  const current = `/turlar/${tour.id}`;
  const groupSize = /^[0-9]+$/.test(values.people ?? '') && Number(values.people) >= 1 && Number(values.people) <= 20
    ? Number(values.people) : 1;
  return layout(`${tour.title} — Unistay`, `
    <div class="wrap inside">
      <a class="back-link" href="${escapeHtml(localizedPath(`/?tur=${tour.category}#turpaketlar`, language))}">${icon('back')} ${t('Turpaketlarga qaytish')}</a>
      <div class="detail-head">
        <div class="inline-tags">
          <span class="tag">${t(categoryNames[tour.category])}</span>
        </div>
        <h1>${escapeHtml(tour.title)}</h1>
        <div class="detail-meta"><span>${icon('pin')}${escapeHtml(location(tour, language))}</span><span>${icon('calendar')}${duration(tour.days, language)}</span></div>
        <a class="button button--primary detail-jump" href="#bron-forma">${t('Bron formasiga o‘tish')} ${icon('down')}</a>
      </div>
      ${tourMaps[tour.id]?.embed ? tourMapBlock(tour, language) : ''}
      <div class="detail-grid">
        <article class="tour-story">
          <img class="detail-image" src="${escapeHtml(tour.image)}" alt="${escapeHtml(tour.sample ? tour.title + ' · ' + t('Illyustratsiya') : tour.title)}" width="960" height="620">
          <p class="detail-summary">${escapeHtml(tour.summary)}</p>
          ${tourMaps[tour.id] && !tourMaps[tour.id].embed ? tourMapBlock(tour, language) : ''}
          <div class="story-block"><h2>${t('Sayohat dasturi')}</h2>
            <ul class="itinerary">${lines(tour.itinerary).map((line) => `<li>${escapeHtml(line)}</li>`).join('')}</ul>
          </div>
          <div class="story-block"><h2>${t('Narxga nimalar kiradi?')}</h2>
            <ul class="included">${lines(tour.included).map((line) => `<li>${icon('check')}${escapeHtml(line)}</li>`).join('')}</ul>
          </div>
        </article>
        <aside class="booking-card" aria-labelledby="booking-title" id="bron-forma">
          <div class="booking-price"><strong>${money(tour.price, language)}</strong><span> / ${t('kishi')}</span></div>
          ${tour.sample ? `<p class="catalog-note">${t('Turpaket narxi kishi boshiga ko‘rsatilgan. Yakuniy narx safar sanasi va guruh hajmiga qarab tasdiqlanadi.')}</p>` : ''}
          <h2 id="booking-title">${t('Sayohatni bron qiling')}</h2>
          <form method="post" action="${localizedPath(current + '/bron', language)}" data-booking-form data-price="${tour.price}" data-currency="${currency(language)}">
            ${alert(error && t(error))}
            <input type="hidden" name="code" value="${escapeHtml(code)}">
            <input type="hidden" name="price" value="${tour.price}">
            <input type="hidden" name="sample" value="${tour.sample ? 1 : 0}">
            <div class="form-grid">
              <label>${t('Safar sanasi')} <input required type="date" name="date" min="${today}" value="${escapeHtml(values.date)}"></label>
              <label>${t('Kishilar soni')}
                <input required type="number" name="people" value="${groupSize}" min="1" max="20" inputmode="numeric">
              </label>
            </div>
            <label>${t('Ism va familiya')} <input required maxlength="100" name="customer" autocomplete="name" placeholder="${t('Ism Familiya')}" value="${escapeHtml(values.customer)}"></label>
            <label>${t('Telefon raqami')} <input required type="tel" maxlength="32" name="phone" autocomplete="tel" placeholder="+998 90 123 45 67" value="${escapeHtml(values.phone)}"></label>
            <p class="fine-print">${t('Ism va telefon raqamingiz bronni boshqarish va siz bilan bog‘lanish uchun ishlatiladi.')}</p>
            <div class="total"><span>${t('Jami')}</span><strong data-total aria-live="polite">${money(tour.price * groupSize, language)}</strong></div>
            <button class="button button--primary full-width" type="submit">${t(tour.sample ? 'Sinov bronini yuborish' : 'Bron qilish')} ${icon('arrow')}</button>
          </form>
          ${paymentInfo(payment, tour.sample, language)}
        </aside>
      </div>
    </div>
  `, { description: tour.summary, language, current });
}

export function bookingResult(booking, payment, language = 'uz') {
  const t = (text) => translate(language, text);
  const href = (path) => localizedPath(path, language);
  const confirmed = booking.status === 'confirmed';
  const cancelled = booking.status === 'cancelled';
  const heading = t(cancelled ? 'Bron bekor qilindi' : confirmed ? 'Bron tasdiqlandi!' : 'Bron qilindi!');
  const note = cancelled ? 'Yangi safar uchun turpaketlar katalogiga qayting.'
    : confirmed ? 'Safaringiz tasdiqlandi. Safar ma’lumotlarini saqlab qo‘ying.'
      : 'So‘rovingiz qabul qilindi. Yakuniy tasdiq holati shu sahifada yangilanadi.';
  return layout(`${heading} — Unistay`, `
    <section class="wrap narrow inside">
      <article class="result-card">
        <span class="result-icon">${icon(cancelled ? 'ticket' : 'check')}</span>
        <h1>${heading}</h1>
        <p>${t(note)}</p>
        <div class="inline-tags centered">
          <span class="tag state--${booking.status}">${t(statusNames[booking.status])}</span>
          ${booking.sample ? sampleBadge(t('Sinov broni')) : ''}
        </div>
        <section class="booking-receipt" aria-label="${t('Bron ma’lumotlari')}">
          <h2>${escapeHtml(booking.tour_title)}</h2>
          <dl>
            <div><dt>${t('Safar sanasi')}</dt><dd>${readableDate(booking.date, language)}</dd></div>
            <div><dt>${t('Kishilar soni')}</dt><dd>${booking.people}</dd></div>
            <div><dt>${t('Jami')}</dt><dd>${money(booking.total, language)}</dd></div>
            ${booking.sample ? '' : `<div><dt>${t('To‘lov holati')}</dt><dd>${t(booking.paid ? 'To‘langan' : 'Kutilmoqda')}</dd></div>`}
          </dl>
          <div class="receipt-code">
            <div><span>${t('Bron kodi')}</span><strong id="booking-code">${booking.code}</strong></div>
            <button class="button button--outline" type="button" data-copy="booking-code" data-copied="${t('Nusxalandi')}" data-selected="${t('Kod belgilandi')}" aria-label="${t('Bron kodini nusxalash')}">${icon('copy')}<span>${t('Nusxalash')}</span></button>
          </div>
          <p class="fine-print">${t('Holatni qayta tekshirish uchun ushbu kodni saqlab qo‘ying.')}</p>
        </section>
        ${cancelled || booking.paid ? '' : paymentInfo(payment, booking.sample, language)}
        <a class="button button--primary full-width" href="${href('/#turpaketlar')}">${t('Turpaketlarga qaytish')} ${icon('arrow')}</a>
      </article>
    </section>
  `, { language, current: `/bron/${booking.code}` });
}

export function lookupPage({ error, code, language = 'uz' } = {}) {
  const t = (text) => translate(language, text);
  const current = '/bron-holati';
  return layout(`${t('Bron holati')} — Unistay`, `
    <section class="wrap narrow inside">
      <article class="result-card">
        <span class="result-icon">${icon('ticket')}</span>
        <h1>${t('Bron holati')}</h1>
        <p>${t('Bron qilganingizda berilgan kodni kiriting.')}</p>
        <form method="post" action="${localizedPath(current, language)}" class="lookup-form">
          ${alert(error && t(error))}
          <label>${t('Bron kodi')} <input name="code" required maxlength="32" spellcheck="false" autocapitalize="characters" autocomplete="off" placeholder="US-XXXX-XXXX-XXXX-XXXX" value="${escapeHtml(code)}"></label>
          <button class="button button--primary full-width" type="submit">${t('Holatni tekshirish')} ${icon('arrow')}</button>
        </form>
      </article>
    </section>
  `, { language, current });
}

export function infoPage(title, message, { admin = false, signIn = false, language = 'uz' } = {}) {
  const t = (text) => translate(language, text);
  return layout(`${t(title)} — Unistay`, `
    <section class="wrap narrow inside">
      <article class="result-card">
        <h1>${escapeHtml(t(title))}</h1>
        <p>${escapeHtml(t(message))}</p>
        ${signIn ? `<a class="button button--primary" href="/signin-with-chatgpt?return_to=%2Fadmin" target="_top">ChatGPT orqali kirish ${icon('arrow')}</a>`
          : `<a class="button button--primary" href="${localizedPath('/', language)}">${t('Bosh sahifa')} ${icon('arrow')}</a>`}
      </article>
    </section>`, { admin, language });
}
