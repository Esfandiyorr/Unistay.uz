import { duration, languages, localizedPath, placesLanguages, translate } from './i18n.js';
import { placeGroups } from './places.js';
import { contact, messageLimits } from './contact.js';
import { alert, currency, escapeHtml, icon, money } from './ui.js';
import { textLines } from './services.js';
import { mapTours, termezMapSection } from './termez-map.js';

export { alert, escapeHtml, icon, money };

export const categoryNames = {
  domestic: 'Ichki turizm',
  international: 'Tashqi turizm',
  guide: 'Gid xizmati',
  education: 'Ta’lim va biznes sayohatlari',
};
const categoryNav = { domestic: 'Ichki turizm', international: 'Tashqi turizm', guide: 'Gid xizmati', education: 'Ta’lim va biznes' };
export const categoryIcons = { domestic: 'mountain', international: 'plane', guide: 'compass', education: 'cap' };
export const categoryCopy = {
  domestic: 'O‘zbekiston bo‘ylab tog‘lar, sharsharalar va tarixiy shaharlar.',
  international: 'Xorijiy davlatlarga qulay turpaketlar.',
  guide: 'Mahalliy gid bilan shahar, obidalar va tabiat yo‘nalishlari.',
  education: 'O‘qituvchilar, talabalar va ta’lim muassasalari guruhlari uchun universitet, seminar, konferensiya va korxonalarga tashriflar.',
};
export const statusNames = { pending: 'Tasdiq kutilmoqda', confirmed: 'Tasdiqlangan', cancelled: 'Bekor qilingan' };
const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
const ASSET_VERSION = 'unistay-5';

export const readableDate = (value, language) => {
  const [year, month, day] = value.split('-');
  if (language === 'de') return `${day}.${month}.${year}`;
  if (language === 'en') {
    return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' })
      .format(new Date(`${value}T12:00:00Z`));
  }
  return `${Number(day)}-${months[Number(month) - 1]} ${year}`;
};
const lines = textLines;
const tag = (label, modifier = '') => `<span class="tag ${modifier}">${label}</span>`;

export function priceParts(tour, language) {
  const t = (text) => translate(language, text);
  if (tour.price_mode === 'request') return { amount: t('Narx so‘rov asosida'), unit: '', request: true };
  return { amount: money(tour.price, language), unit: t(tour.price_mode === 'group' ? 'butun guruh uchun' : 'kishi boshiga') };
}

function priceHtml(tour, language, className = 'price') {
  const { amount, unit, request } = priceParts(tour, language);
  return `<span class="${className}${request ? ` ${className}--request` : ''}"><strong>${amount}</strong>${unit ? `<small>${unit}</small>` : ''}</span>`;
}

function imageOrPlaceholder(src, { alt = '', category = 'domestic', className = '', width = 1200, height = 800, lazy = true } = {}) {
  if (src) return `<img class="${className}" src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" width="${width}" height="${height}" ${lazy ? 'loading="lazy"' : ''}>`;
  return `<span class="photo-placeholder ${className}" aria-hidden="true">${icon(categoryIcons[category] ?? 'image')}</span>`;
}

function brand(language, { light = true } = {}) {
  const t = (text) => translate(language, text);
  return `<a href="${localizedPath('/', language)}" class="brand" aria-label="${t('UniStay bosh sahifasi')}">
    <img src="/assets/${light ? 'unistay-logo-light' : 'unistay-logo'}.png" alt="UniStay" width="132" height="51">
    <span class="brand-powered">Powered by TerDU</span>
  </a>`;
}

const terduLogo = (language, size = 46) => `<img class="terdu-logo" src="/assets/terdu-logo.png" alt="${translate(language, 'Termiz davlat universiteti')}" width="${size}" height="${size}">`;

export function layout(title, body, {
  description, admin = false, language = 'uz', current = '/', languageChoices = languages, home = false, bodyClass = '',
} = {}) {
  const t = (text) => translate(language, text);
  const href = (path) => localizedPath(path, language);
  const languageNav = Object.entries(languageChoices).map(([key, label]) => `
    <a href="${escapeHtml(localizedPath(current, key))}" lang="${key}" hreflang="${key}" data-language="${key}"
      aria-label="${label}" ${key === language ? 'aria-current="true"' : ''}>${key.toUpperCase()}</a>`).join('');
  const nav = admin ? '' : `<nav aria-label="${t('Asosiy menyu')}" class="main-nav">
      ${Object.entries(categoryNav).map(([key, label]) => `<a href="${escapeHtml(href(`/?tur=${key}`))}" data-tab-link="${key}">${icon(categoryIcons[key])}<span>${t(label)}</span></a>`).join('')}
      <a href="${escapeHtml(href('/#aloqa'))}">${icon('phone')}<span>${t('Aloqa')}</span></a>
    </nav>`;
  return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#062a1c">
  <meta name="description" content="${escapeHtml(description || t('UniStay — TerDU qoshidagi turfirma: ichki va tashqi turizm, gid xizmati, ta’lim va biznes sayohatlari.'))}">
  <title>${escapeHtml(title)}</title>
  <link rel="icon" href="/assets/favicon.png" type="image/png">
  <link rel="stylesheet" href="/assets/style.css?v=${ASSET_VERSION}">
  ${home ? `<script src="/assets/gate.js?v=${ASSET_VERSION}"></script>` : ''}
  <script src="/assets/site.js?v=${ASSET_VERSION}" defer></script>
</head>
<body class="${bodyClass}">
  <a href="#asosiy" class="skip-link">${t('Asosiy mazmunga o‘tish')}</a>
  <header class="site-header">
    <div class="wrap header-bar">
      ${brand(language)}
      ${nav}
      <div class="header-tools">
        ${admin ? `<a class="button button--glass" href="/">${icon('back')} <span>Saytga qaytish</span></a>` : `
        <nav class="language-nav" aria-label="${t('Til')}">${languageNav}</nav>
        <a class="header-icon" href="${href('/bron-holati')}" aria-label="${t('Bron holati')}" title="${t('Bron holati')}">${icon('ticket')}</a>`}
        ${terduLogo(language, 44)}
      </div>
    </div>
  </header>
  <main id="asosiy">${body}</main>
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        ${brand(language)}
        <p>${t('Termiz davlat universiteti qoshidagi turfirma.')}</p>
      </div>
      <address class="footer-contact">
        <a href="${contact.phoneHref}">${icon('phone')} ${contact.phone}</a>
        <a href="mailto:${contact.email}">${icon('mail')} ${contact.email}</a>
        <span>${icon('clock')} ${t('Qabul vaqti')}: ${contact.hours}</span>
      </address>
      <nav class="footer-links" aria-label="${t('Quyi menyu')}">
        <a href="${href('/joylar')}">${t('Turistik joylar')}</a>
        <a href="${href('/bron-holati')}">${t('Bron holati')}</a>
        <a href="/admin">${icon('lock')} ${t('Admin panel')}</a>
      </nav>
      <div class="footer-terdu">${terduLogo(language, 72)}</div>
    </div>
    <p class="wrap footer-copy">© ${new Date().getUTCFullYear()} UniStay · Powered by TerDU</p>
  </footer>
</body>
</html>`;
}

function tourHref(tour, language, hash = '') {
  return localizedPath(`/turlar/${tour.id}${hash}`, language);
}

function tourCard(tour, language) {
  const t = (text) => translate(language, text);
  return `<article class="tour-card">
    <div class="card-image">
      ${imageOrPlaceholder(tour.image, { category: tour.category, width: 600, height: 400 })}
      ${tour.illustration && tour.image ? tag(t('Illyustratsiya'), 'tag--glass') : ''}
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span>${icon('pin')}${escapeHtml(tour.location)}</span>
        <span>${icon('calendar')}${duration(tour.days, language)}</span>
      </div>
      <h3><a class="card-link" href="${tourHref(tour, language)}">${escapeHtml(tour.title)}</a></h3>
      ${tour.audience ? `<p class="card-audience">${icon('users')}<span><b>${t('Kimlar uchun')}:</b> ${escapeHtml(tour.audience)}</span></p>` : ''}
      <div class="card-bottom">
        <div>
          ${tour.sample && tour.price_mode !== 'request' ? `<small class="price-label">${t('Taxminiy narx')}</small>` : ''}
          ${priceHtml(tour, language)}
        </div>
        <a class="card-book" href="${tourHref(tour, language, '#bron-forma')}">${t(tour.price_mode === 'request' ? 'Bog‘lanish' : 'Bron qilish')} ${icon('arrow')}</a>
      </div>
    </div>
  </article>`;
}

// A photo shown whole: a sharp copy fitted inside, on a blurred copy that fills the edges.
function fittedPhoto(src, className, { priority = false } = {}) {
  const source = src ? `src="${escapeHtml(src)}"` : '';
  return `<img class="${className}-fill" ${source} alt="" aria-hidden="true"><img class="${className}-photo" ${source} alt=""${priority ? ' fetchpriority="high"' : ''}>`;
}

// A section's banner words: the admin's text for this language, else the built-in wording.
function sectionCopy(texts, key, language) {
  const custom = texts?.[key]?.[language] ?? {};
  return {
    title: custom.title || translate(language, categoryNames[key]),
    text: custom.text || translate(language, categoryCopy[key]),
  };
}

const tourBackground = (tour, media) => tour.background || media[`bg_${tour.category}`] || media.hero || tour.image || '';

// The slider has one set of slides for the advertised tours and one per section. The header
// links switch sets, so each section shows its own picture and tours.
function heroSets(tours, featured) {
  const sets = [['all', featured.length ? featured.map((tour) => ({ tour })) : [{ welcome: true }]]];
  for (const key of Object.keys(categoryNames)) {
    const own = tours.filter((tour) => tour.category === key);
    const ordered = [...own.filter((tour) => tour.featured), ...own.filter((tour) => !tour.featured)].slice(0, 8);
    sets.push([key, [{ category: key }, ...ordered.map((tour) => ({ tour }))]]);
  }
  return sets;
}

function slide(item, { set, index, active, media, language, copy }) {
  const t = (text) => translate(language, text);
  const attributes = `data-slide data-set="${set}" data-index="${index}" ${active ? '' : 'hidden'} aria-roledescription="${t('slayd')}"`;
  if (item.welcome) {
    return `<article class="slide" ${attributes} data-background="${escapeHtml(media.hero || '')}" aria-label="UniStay">
      <p class="slide-kicker">UniStay · TerDU</p>
      <h2 class="slide-title">${t('Sayohatni biz bilan boshlang')}</h2>
      <a class="button button--accent button--lg" href="#turpaketlar">${t('Yo‘nalishlar')} ${icon('down')}</a>
    </article>`;
  }
  if (item.category) {
    const key = item.category;
    return `<article class="slide" ${attributes} data-background="${escapeHtml(media[`bg_${key}`] || media.hero || '')}" aria-label="${t(categoryNames[key])}">
      <p class="slide-kicker">${icon(categoryIcons[key])} UniStay · TerDU</p>
      <h2 class="slide-title">${escapeHtml(copy[key].title)}</h2>
      <p class="slide-text">${escapeHtml(copy[key].text)}</p>
      <a class="button button--accent button--lg" href="#turpaketlar">${t('Turpaketlarni ko‘rish')} ${icon('down')}</a>
    </article>`;
  }
  const { tour } = item;
  const background = tourBackground(tour, media);
  const price = priceParts(tour, language);
  return `<article class="slide" ${attributes} data-background="${escapeHtml(background)}" aria-label="${escapeHtml(tour.title)}">
    <p class="slide-kicker">${icon(categoryIcons[tour.category])} ${t(categoryNames[tour.category])}${tour.illustration && background ? ` · ${t('Illyustratsiya')}` : ''}</p>
    <h2 class="slide-title">${escapeHtml(tour.title)}</h2>
    <ul class="slide-facts">
      <li>${icon('pin')}${escapeHtml(tour.location)}</li>
      <li>${icon('calendar')}${duration(tour.days, language)}</li>
      <li>${icon('wallet')}${price.amount}${price.unit ? ` <small>· ${price.unit}</small>` : ''}</li>
    </ul>
    <a class="button button--accent button--lg" href="${tourHref(tour, language)}">${t('Turni ko‘rish')} ${icon('arrow')}</a>
  </article>`;
}

function heroSlider(tours, featured, initialSet, media, language, copy) {
  const t = (text) => translate(language, text);
  const sets = heroSets(tours, featured);
  const current = sets.some(([set]) => set === initialSet) ? initialSet : 'all';
  let counter = 0;
  const items = sets.flatMap(([set, list]) => list.map((item, position) => ({ item, set, position, index: counter++ })));
  const visible = items.filter(({ set }) => set === current);
  const first = items.find(({ set }) => set === current);
  const firstBackground = first.item.tour ? tourBackground(first.item.tour, media) : first.item.category
    ? media[`bg_${first.item.category}`] || media.hero || '' : media.hero || '';
  return `<section class="hero${visible.length < 2 ? ' hero--single' : ''}" data-hero data-set="${current}" aria-roledescription="${t('karusel')}" aria-label="${t('Reklama: tanlangan turpaketlar')}">
    <h1 class="visually-hidden">UniStay — ${t('TerDU qoshidagi turfirma')}</h1>
    <div class="hero-backdrop" aria-hidden="true">
      <div class="hero-layer${firstBackground ? ' has-image is-visible' : ''}" data-layer>${fittedPhoto(firstBackground, 'hero', { priority: true })}</div>
      <div class="hero-layer" data-layer>${fittedPhoto('', 'hero')}</div>
    </div>
    <div class="hero-shade"></div>
    <div class="wrap hero-body">
      <div class="hero-slides" aria-live="polite">${items.map(({ item, set, index }) => slide(item, { set, index, active: index === first.index, media, language, copy })).join('')}</div>
      <div class="hero-rail" data-rail>
        ${items.filter(({ item }) => item.tour).map(({ item: { tour }, set, index }) => `<button type="button" class="rail-card" data-goto="${index}" data-set="${set}" ${set === current ? '' : 'hidden'} aria-label="${escapeHtml(tour.title)}">
          ${imageOrPlaceholder(tour.image || tour.background, { category: tour.category, width: 400, height: 520 })}
          <span class="rail-card-text"><strong>${escapeHtml(tour.title)}</strong><small>${escapeHtml(tour.location)}</small></span>
        </button>`).join('')}
      </div>
    </div>
    <div class="wrap hero-controls">
      <div class="hero-dots" role="group" aria-label="${t('Slaydni tanlash')}">
        ${items.map(({ set, index, position }) => `<button type="button" class="hero-dot" data-goto="${index}" data-set="${set}" ${set === current ? '' : 'hidden'} ${index === first.index ? 'aria-current="true"' : ''} aria-label="${t('Slayd')} ${position + 1}"><span></span></button>`).join('')}
      </div>
      <div class="hero-buttons">
        <span class="hero-counter" data-counter>1 / ${visible.length}</span>
        <button type="button" class="round-button" data-prev aria-label="${t('Oldingi slayd')}">${icon('prev')}</button>
        <button type="button" class="round-button" data-pause aria-pressed="false" aria-label="${t('Avtomatik almashishni to‘xtatish')}" data-label-pause="${t('Avtomatik almashishni to‘xtatish')}" data-label-play="${t('Avtomatik almashishni davom ettirish')}">${icon('pause', 'icon-pause')}${icon('play', 'icon-play')}</button>
        <button type="button" class="round-button" data-next aria-label="${t('Keyingi slayd')}">${icon('next')}</button>
      </div>
      <div class="hero-progress" aria-hidden="true"><span data-progress></span></div>
    </div>
  </section>`;
}

function intro(media, language) {
  const t = (text) => translate(language, text);
  return `<div class="intro" data-intro role="dialog" aria-modal="true" aria-labelledby="intro-title">
    ${media.intro ? `<img class="intro-photo" src="${escapeHtml(media.intro)}" alt="" fetchpriority="high">`
      : '<div class="intro-cabin" aria-hidden="true"><div class="intro-window"><span class="intro-cloud"></span><span class="intro-cloud intro-cloud--two"></span></div></div>'}
    <div class="intro-shade"></div>
    <div class="intro-content">
      <img class="intro-logo" src="/assets/unistay-logo-light.png" alt="UniStay" width="240" height="93">
      <p class="intro-title" id="intro-title">${t('Sayohatga tayyormisiz?')}</p>
      <button type="button" class="button button--accent button--xl" data-intro-start>${t('Ha, boshladik!')} ${icon('plane')}</button>
    </div>
  </div>`;
}

function musicButton(media, language) {
  if (!media.music) return '';
  const t = (text) => translate(language, text);
  return `<audio data-music src="${escapeHtml(media.music)}" preload="none" loop></audio>
    <button type="button" class="music-toggle" data-music-toggle aria-pressed="false" aria-label="${t('Musiqani yoqish')}"
      data-label-play="${t('Musiqani yoqish')}" data-label-stop="${t('Musiqani to‘xtatish')}">
      ${icon('music', 'icon-play')}${icon('pause', 'icon-pause')}<span class="music-bars" aria-hidden="true"><i></i><i></i><i></i></span>
    </button>`;
}

// Education trips are arranged for a whole group by phone: the box says so and shows the number.
function groupCall(language) {
  const t = (text) => translate(language, text);
  return `<aside class="group-call" aria-labelledby="group-call-title">
    <strong id="group-call-title">${t('Guruh bilan bormoqchimisiz?')}</strong>
    <p>${t('Qo‘ng‘iroq qiling: sana, narx va dasturni birga kelishamiz.')}</p>
    <a class="button button--accent" href="${contact.phoneHref}">${icon('phone')} ${contact.phone}</a>
    <small>${t('Qabul vaqti')}: ${contact.hours}</small>
  </aside>`;
}

function catalogSection(tours, category, media, language, copy) {
  const t = (text) => translate(language, text);
  const tabs = Object.entries(categoryNames).map(([key, title]) => `
    <a class="tab" role="tab" id="tab-${key}" data-tab="${key}" aria-controls="panel-${key}" aria-selected="${key === category}"
      href="${escapeHtml(localizedPath(`/?tur=${key}#turpaketlar`, language))}">${icon(categoryIcons[key])}<span>${t(title)}</span></a>`).join('');
  const panels = Object.keys(categoryNames).map((key) => {
    const matches = tours.filter((tour) => tour.category === key);
    const background = media[`banner_${key}`] || media[`bg_${key}`];
    return `<div class="tab-panel" role="tabpanel" id="panel-${key}" aria-labelledby="tab-${key}" data-panel="${key}" ${key === category ? '' : 'hidden'}>
      <div class="panel-row${key === 'education' ? ' panel-row--cta' : ''}">
        <div class="panel-intro${background ? ' panel-intro--photo' : ''}">
          ${background ? `<img src="${escapeHtml(background)}" alt="" loading="lazy">` : ''}
          <div><h3>${escapeHtml(copy[key].title)}</h3><p>${escapeHtml(copy[key].text)}</p></div>
        </div>
        ${key === 'education' ? groupCall(language) : ''}
      </div>
      <div class="tour-grid">
        ${matches.length ? matches.map((tour) => tourCard(tour, language)).join('') : `<p class="empty">${t('Bu bo‘limda hozircha turpaketlar yo‘q.')}</p>`}
      </div>
    </div>`;
  }).join('');
  return `<section class="catalog wrap" id="turpaketlar" aria-labelledby="catalog-title">
    <div class="section-title">
      <p class="eyebrow">${t('YO‘NALISHLAR')}</p>
      <h2 id="catalog-title">${t('Sayohatingizni tanlang')}</h2>
    </div>
    <div class="tabs" role="tablist" aria-label="${t('Turpaket toifasi')}">${tabs}</div>
    ${panels}
  </section>`;
}

function contactSection(language, { sent = false, values = {}, error } = {}) {
  const t = (text) => translate(language, text);
  const value = (name) => escapeHtml(values[name] ?? '');
  return `<section class="contact" id="aloqa" aria-labelledby="contact-title">
    <div class="wrap contact-grid">
      <div class="contact-about">
        <p class="eyebrow">${t('ALOQA')}</p>
        <h2 id="contact-title">${t('Aloqa')}</h2>
        <p class="contact-lead">${t('UniStay — Termiz davlat universiteti qoshida tashkil etilgan turfirma.')}</p>
        <p>${t('70 yildan ortiq tarixga ega universitet nomi biz uchun ishonch, kafolat va brend. Har bir safarni puxta rejalashtiramiz va yo‘l davomida yoningizda bo‘lamiz.')}</p>
        <ul class="trust-list">
          <li>${icon('shield')}<span>${t('Ishonch')}</span></li>
          <li>${icon('award')}<span>${t('Kafolat')}</span></li>
          <li>${icon('star')}<span>${t('Brend')}</span></li>
        </ul>
        <div class="contact-cards">
          <a class="contact-card" href="${contact.phoneHref}">${icon('phone')}<span><small>${t('Telefon')}</small><strong>${contact.phone}</strong></span></a>
          <a class="contact-card" href="mailto:${contact.email}?subject=UniStay">${icon('mail')}<span><small>${t('Email')}</small><strong>${contact.email}</strong></span></a>
          <div class="contact-card">${icon('clock')}<span><small>${t('Qabul vaqti')}</small><strong>${contact.hours}</strong></span></div>
        </div>
      </div>
      <div class="form-card">
        <h3>${icon('message')} ${t('Xabar yuborish')}</h3>
        ${sent ? `<p class="notice" role="status">${icon('check')} ${t('Xabaringiz yuborildi. Tez orada siz bilan bog‘lanamiz.')}</p>` : ''}
        <form method="post" action="${escapeHtml(localizedPath('/murojaat', language))}" class="stack-form">
          ${alert(error && t(error))}
          <label>${t('Ismingiz')} <input required maxlength="${messageLimits.name}" name="name" autocomplete="name" value="${value('name')}"></label>
          <label>${t('Telefon yoki email')} <input required maxlength="${messageLimits.reply}" name="reply_to" autocomplete="tel" placeholder="+998 90 123 45 67" value="${value('reply_to')}"></label>
          <label>${t('Xabaringiz')} <textarea required minlength="10" maxlength="${messageLimits.message}" name="message" rows="4">${value('message')}</textarea></label>
          <label class="visually-hidden" aria-hidden="true">Website <input name="website" tabindex="-1" autocomplete="off"></label>
          <button class="button button--primary" type="submit">${t('Yuborish')} ${icon('send')}</button>
        </form>
      </div>
    </div>
  </section>`;
}

export function home(tours, { category, heroSet = 'all', media, texts, slides, contactState = {}, language = 'uz' }) {
  const t = (text) => translate(language, text);
  const copy = Object.fromEntries(Object.keys(categoryNames).map((key) => [key, sectionCopy(texts, key, language)]));
  const current = category === 'domestic' ? '/' : `/?tur=${category}`;
  return layout(t('UniStay — TerDU qoshidagi turfirma'), `
    ${intro(media, language)}
    ${heroSlider(tours, slides, heroSet, media, language, copy)}
    ${catalogSection(tours, category, media, language, copy)}
    ${contactSection(language, contactState)}
    ${musicButton(media, language)}
  `, { language, current, home: true, bodyClass: 'page-home' });
}

export function placesCatalog(language) {
  const t = (text) => translate(language, text);
  const title = t('Turistik joylar');
  const description = t('Surxondaryodagi tarixiy obidalar, tog‘lar va sharsharalar haqida o‘qing. Har bir joy uchun tashrifga oid tavsiya bor.');
  return layout(`${title} — UniStay`, `
    <section class="page-head"><div class="wrap">
      <h1>${title}</h1>
      <p>${description}</p>
      <div class="chip-links">
        ${placeGroups.map((group) => `<a class="chip" href="#${group.id}">${t(group.title)} ${icon('down')}</a>`).join('')}
      </div>
    </div></section>
    <div class="wrap inside places-page">
      ${placeGroups.map((group) => `
        <section class="place-group" id="${group.id}" aria-labelledby="${group.id}-title">
          <h2 id="${group.id}-title">${t(group.title)}</h2>
          <div class="tour-grid">
            ${group.places.map(({ [language]: place }) => `<article class="place-card">
              <div class="card-meta"><span>${icon('pin')}${escapeHtml(place.location)}</span></div>
              <h3>${escapeHtml(place.name)}</h3>
              <p>${escapeHtml(place.description)}</p>
              <div class="place-tip"><strong>${t('Tashrif tavsiyasi')}</strong><p>${escapeHtml(place.tip)}</p></div>
            </article>`).join('')}
          </div>
        </section>`).join('')}
    </div>
  `, { description, language, current: '/joylar', languageChoices: placesLanguages });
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

function priceBreakdown(tour, language) {
  const t = (text) => translate(language, text);
  const included = lines(tour.included).map(escapeHtml);
  const extra = lines(tour.excluded).map(escapeHtml);
  if (!included.length && !extra.length) return '';
  return `<div class="price-lists">
    ${included.length ? `<div><h3>${icon('check')} ${t('Narxga kiradi')}</h3><ul class="list-included">${included.map((item) => `<li>${item}</li>`).join('')}</ul></div>` : ''}
    ${extra.length ? `<div><h3>${icon('wallet')} ${t('Alohida to‘lanadi')}</h3><ul class="list-extra">${extra.map((item) => `<li>${item}</li>`).join('')}</ul></div>` : ''}
  </div>`;
}

function bookingForm(tour, { today, code, values, error, language }) {
  const t = (text) => translate(language, text);
  const groupSize = /^[0-9]+$/.test(values.people ?? '') && Number(values.people) >= 1 && Number(values.people) <= 20
    ? Number(values.people) : 1;
  const perPerson = tour.price_mode !== 'group';
  return `<form method="post" action="${localizedPath(`/turlar/${tour.id}/bron`, language)}" class="stack-form" data-booking-form
      data-price="${tour.price}" data-per-person="${perPerson ? 1 : 0}" data-currency="${currency(language)}">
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
    <div class="total"><span>${t('Jami')}</span><strong data-total aria-live="polite">${money(perPerson ? tour.price * groupSize : tour.price, language)}</strong></div>
    <button class="button button--primary full-width" type="submit">${t(tour.sample ? 'Sinov bronini yuborish' : 'Bron qilish')} ${icon('arrow')}</button>
  </form>`;
}

// Programs priced per group: the visitor calls or writes, there is no booking form.
function requestContact(language) {
  const t = (text) => translate(language, text);
  return `<div class="request-contact">
    <h2 id="booking-title">${t('Guruh uchun bog‘laning')}</h2>
    <p>${t('Narx va dastur qatnashchilar soni hamda sanaga qarab kelishiladi. Qo‘ng‘iroq qiling yoki xabar yozing.')}</p>
    <a class="button button--primary full-width" href="${contact.phoneHref}">${icon('phone')} ${contact.phone}</a>
    <a class="button button--outline full-width" href="${escapeHtml(localizedPath('/#aloqa', language))}">${icon('message')} ${t('Xabar yozish')}</a>
    <p class="fine-print">${t('Qabul vaqti')}: ${contact.hours}</p>
  </div>`;
}

export function tourDetail(tour, {
  payment, today, code, values = {}, error, language = 'uz', shareUrl, media = {},
} = {}) {
  const t = (text) => translate(language, text);
  const current = `/turlar/${tour.id}`;
  const banner = tour.background || tour.image || media[`bg_${tour.category}`] || media.hero || '';
  const request = tour.price_mode === 'request';
  return layout(`${tour.title} — UniStay`, `
    <section class="tour-hero">
      ${banner ? fittedPhoto(banner, 'tour-hero', { priority: true }) : ''}
      <div class="hero-shade"></div>
      <div class="wrap tour-hero-body">
        <a class="back-link" href="${escapeHtml(localizedPath(`/?tur=${tour.category}#turpaketlar`, language))}">${icon('back')} ${t(categoryNames[tour.category])}</a>
        <div class="inline-tags">
          ${tag(`${icon(categoryIcons[tour.category])} ${t(categoryNames[tour.category])}`, 'tag--glass')}
          ${tour.sample ? tag(t('Namunaviy dastur'), 'tag--glass') : ''}
          ${tour.illustration && banner ? tag(t('Illyustratsiya'), 'tag--glass') : ''}
        </div>
        <h1>${escapeHtml(tour.title)}</h1>
        <ul class="slide-facts">
          <li>${icon('pin')}${escapeHtml(tour.location)}</li>
          <li>${icon('calendar')}${duration(tour.days, language)}</li>
          ${tour.audience ? `<li>${icon('users')}${escapeHtml(tour.audience)}</li>` : ''}
        </ul>
      </div>
    </section>
    <div class="wrap tour-layout">
      <article class="tour-main">
        <p class="tour-summary">${escapeHtml(tour.summary)}</p>
        <div class="share-row">
          <a class="button button--telegram" href="${escapeHtml(shareUrl)}" target="_blank" rel="noopener" data-telegram-share>${icon('telegram')} ${t('Telegramda ulashish')}</a>
        </div>
        <section class="story-block"><h2>${t('Sayohat dasturi')}</h2>
          <ul class="itinerary">${lines(tour.itinerary).map((line) => `<li>${escapeHtml(line)}</li>`).join('')}</ul>
        </section>
        ${mapTours.has(tour.id) ? termezMapSection(language) : ''}
      </article>
      <aside class="booking-card" aria-labelledby="booking-title" id="bron-forma">
        <div class="booking-price">
          ${tour.sample && !request ? `<small class="price-label">${t('Taxminiy narx')}</small>` : ''}
          ${priceHtml(tour, language, 'price price--large')}
        </div>
        ${priceBreakdown(tour, language)}
        ${request ? `${alert(error && t(error))}${requestContact(language)}` : `
        <h2 id="booking-title">${t('Sayohatni bron qiling')}</h2>
        ${bookingForm(tour, { today, code, values, error, language })}
        ${paymentInfo(payment, tour.sample, language)}`}
      </aside>
    </div>
    <a class="mobile-book-bar" href="#bron-forma">
      <span><strong>${priceParts(tour, language).amount}</strong>${priceParts(tour, language).unit ? `<small>${priceParts(tour, language).unit}</small>` : ''}</span>
      <span class="button button--accent">${t(request ? 'Bog‘lanish' : 'Bron qilish')} ${icon('arrow')}</span>
    </a>
  `, { description: tour.summary, language, current, bodyClass: 'page-tour' });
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
  return layout(`${heading} — UniStay`, `
    <section class="wrap narrow inside">
      <article class="result-card">
        <span class="result-icon">${icon(cancelled ? 'ticket' : 'check')}</span>
        <h1>${heading}</h1>
        <p>${t(note)}</p>
        <div class="inline-tags centered">
          ${tag(t(statusNames[booking.status]), `state--${booking.status}`)}
          ${booking.sample ? tag(t('Sinov broni'), 'tag--sample') : ''}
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
        <a class="button button--primary full-width" href="${href(`/turlar/${booking.tour_id}`)}">${t('Tur sahifasiga o‘tish')} ${icon('arrow')}</a>
      </article>
    </section>
  `, { language, current: `/bron/${booking.code}` });
}

export function lookupPage({ error, code, language = 'uz' } = {}) {
  const t = (text) => translate(language, text);
  const current = '/bron-holati';
  return layout(`${t('Bron holati')} — UniStay`, `
    <section class="wrap narrow inside">
      <article class="result-card">
        <span class="result-icon">${icon('ticket')}</span>
        <h1>${t('Bron holati')}</h1>
        <p>${t('Bron qilganingizda berilgan kodni kiriting.')}</p>
        <form method="post" action="${localizedPath(current, language)}" class="stack-form">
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
  return layout(`${t(title)} — UniStay`, `
    <section class="wrap narrow inside">
      <article class="result-card">
        <h1>${escapeHtml(t(title))}</h1>
        <p>${escapeHtml(t(message))}</p>
        ${signIn ? `<a class="button button--primary" href="/signin-with-chatgpt?return_to=%2Fadmin" target="_top">ChatGPT orqali kirish ${icon('arrow')}</a>`
          : `<a class="button button--primary" href="${localizedPath('/', language)}">${t('Bosh sahifa')} ${icon('arrow')}</a>`}
      </article>
    </section>`, { admin, language });
}
