import { languages } from './i18n.js';
import { homeMediaSlots } from './settings.js';
import { parseServices, priceModes, serviceNames, serviceStates, SERVICE_NOTE_LIMIT } from './services.js';
import { tourTextLimits, translatedTourFields } from './tour-text.js';
import {
  alert, categoryIcons, categoryNames, escapeHtml, icon, layout, money, readableDate, statusNames,
} from './views.js';

const sections = {
  turlar: { label: 'Turpaketlar', icon: 'map' },
  bronlar: { label: 'Bronlar', icon: 'ticket', count: 'bookings' },
  guruhlar: { label: 'Guruh so‘rovlari', icon: 'users', count: 'groups' },
  fikrlar: { label: 'Fikrlar', icon: 'quote', count: 'reviews' },
  murojaatlar: { label: 'Xabarlar', icon: 'message', count: 'messages' },
  bosh: { label: 'Bosh sahifa', icon: 'image' },
  tolov: { label: 'To‘lov', icon: 'wallet' },
};
export const groupStatuses = { new: 'Yangi', contacted: 'Bog‘lanildi', closed: 'Yopildi' };
export const reviewStatuses = { pending: 'Tasdiq kutmoqda', approved: 'Tasdiqlangan', hidden: 'Yashirilgan' };
const dateTime = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tashkent', dateStyle: 'short', timeStyle: 'short' });
const checked = (value) => value ? 'checked' : '';
const selected = (value) => value ? 'selected' : '';
const telHref = (phone) => `tel:${escapeHtml(String(phone).replace(/[^+\d]/g, ''))}`;
const unitLabel = (tour) => tour.price_mode === 'request' ? priceModes.request
  : `${money(tour.price)} · ${tour.price_mode === 'group' ? 'butun guruh' : 'kishi boshiga'}`;

function pagination(section, page, hasNext) {
  if (page <= 1 && !hasNext) return '';
  return `<nav class="pagination" aria-label="Sahifalar">
    ${page > 1 ? `<a class="button button--outline" href="/admin?bolim=${section}&amp;sahifa=${page - 1}">${icon('back')} Oldingi</a>` : ''}
    ${hasNext ? `<a class="button button--outline" href="/admin?bolim=${section}&amp;sahifa=${page + 1}">Keyingi ${icon('arrow')}</a>` : ''}
  </nav>`;
}

function adminShell(title, active, body, { notice, error, counts = {}, action = '' } = {}) {
  return layout(`${title} — UniStay admin`, `
    <div class="admin-layout">
      <nav class="admin-nav" aria-label="Admin panel bo‘limlari">
        ${Object.entries(sections).map(([key, section]) => {
          const count = section.count ? Number(counts[section.count] ?? 0) : 0;
          return `<a href="/admin?bolim=${key}" ${active === key ? 'aria-current="page"' : ''}>
            ${icon(section.icon)}<span>${section.label}</span>${count ? `<b class="nav-count" aria-label="${count} ta yangi">${count}</b>` : ''}
          </a>`;
        }).join('')}
      </nav>
      <section class="admin-page">
        <div class="admin-head">
          <h1>${escapeHtml(title)}</h1>
          ${action}
        </div>
        <div class="booking-notice" data-admin-notice hidden>
          <p data-booking-notice role="status"></p>
          <a class="button button--outline button--small" data-booking-inbox href="/admin?bolim=bronlar">Ko‘rish ${icon('arrow')}</a>
        </div>
        ${notice ? `<p class="notice" role="status">${icon('check')} ${escapeHtml(notice)}</p>` : ''}
        ${alert(error)}
        ${body}
      </section>
    </div>
  `, { admin: true, bodyClass: 'page-admin' });
}

function thumb(src, category, size = 'small') {
  return src ? `<img class="admin-thumb admin-thumb--${size}" src="${escapeHtml(src)}" alt="" loading="lazy">`
    : `<span class="admin-thumb admin-thumb--${size} photo-placeholder" aria-hidden="true">${icon(categoryIcons[category] ?? 'image')}</span>`;
}

export function adminTours(tours, { notice, counts, featured }) {
  const groups = Object.entries(categoryNames).map(([key, title]) => {
    const items = tours.filter((tour) => tour.category === key);
    return `<section class="admin-panel">
      <div class="panel-head">
        <h2>${icon(categoryIcons[key])} ${title} <small>${items.length} ta</small></h2>
        <a class="button button--outline button--small" href="/admin/turlar/yangi?bolim=${key}">${icon('plus')} Qo‘shish</a>
      </div>
      ${items.length ? `<ul class="admin-tour-list">
        ${items.map((tour) => `<li>
          ${thumb(tour.image, tour.category)}
          <div class="admin-tour-name">
            <a href="/admin/turlar/${tour.id}"><strong>${escapeHtml(tour.title)}</strong></a>
            <small>${escapeHtml(tour.location)} · ${tour.days} kun · ${unitLabel(tour)}</small>
            <small>${tour.next_date ? `${icon('calendar')} Eng yaqin sana: ${readableDate(tour.next_date, 'uz')} · ${tour.upcoming} ta sana` : `${icon('calendar')} Sana belgilanmagan`}</small>
          </div>
          <div class="inline-tags">
            ${tour.featured ? `<span class="tag tag--accent">${icon('star')} Reklamada</span>` : ''}
            ${tour.image ? '' : '<span class="tag tag--warn">Rasm yo‘q</span>'}
            ${tour.sample ? '<span class="tag tag--sample">Namuna</span>' : ''}
            <span class="tag ${tour.published ? 'state--confirmed' : 'state--cancelled'}">${tour.published ? 'E’lon qilingan' : 'Yashirilgan'}</span>
          </div>
          <a class="button button--outline button--small" href="/admin/turlar/${tour.id}" aria-label="${escapeHtml(tour.title)} turini tahrirlash">Tahrirlash</a>
        </li>`).join('')}
      </ul>` : '<p class="empty">Bu bo‘limda hozircha turpaket yo‘q.</p>'}
    </section>`;
  }).join('');
  return adminShell('Turpaketlar', 'turlar', `
    <p class="admin-lead">${icon('star')}<span>Bosh sahifadagi reklama slayderida <b>${featured}</b> ta turpaket. Turpaketni slayderga qo‘shish uchun tahrirlash sahifasida «Reklama slayderida ko‘rsatish» belgisini qo‘ying.</span></p>
    ${groups}
  `, { notice, counts, action: `<a class="button button--primary" href="/admin/turlar/yangi">${icon('plus')} Turpaket qo‘shish</a>` });
}

function field(label, name, values, attributes = '', help = '') {
  return `<label>${label}<input name="${name}" ${attributes} value="${escapeHtml(values[name] ?? '')}">${help ? `<small>${help}</small>` : ''}</label>`;
}

function area(label, name, values, { limit, required = false, help, rows = 3 } = {}) {
  return `<label>${label}
    <textarea name="${name}" rows="${rows}" maxlength="${limit}" ${required ? 'required' : ''}>${escapeHtml(values[name] ?? '')}</textarea>
    ${help ? `<small>${help}</small>` : ''}
  </label>`;
}

function imageField({ name, label, current, size, hint, category }) {
  const previewId = `preview-${name}`;
  return `<div class="image-field">
    <div class="image-preview image-preview--${name}">
      ${current ? `<img id="${previewId}" src="${escapeHtml(current)}" alt="${label}">`
        : `<img id="${previewId}" alt="${label}" hidden><span class="photo-placeholder" data-placeholder-for="${previewId}">${icon(categoryIcons[category] ?? 'image')}<small>Rasm yuklanmagan</small></span>`}
    </div>
    <div class="image-controls">
      <strong>${label}</strong>
      <small>${hint} Tavsiya etilgan o‘lcham: <b>${size}</b>. JPG, PNG yoki WebP, 5 MB gacha.</small>
      <label class="file-button">${icon('upload')} <span>${current ? 'Rasmni almashtirish' : 'Rasm tanlash'}</span>
        <input type="file" name="${name}" accept="image/jpeg,image/png,image/webp" data-preview="${previewId}" data-max="5242880">
      </label>
      ${current ? `<label class="checkbox"><input type="checkbox" name="remove_${name}"> Rasmni olib tashlash</label>` : ''}
    </div>
  </div>`;
}

export function adminTourForm({ tour, values, translations, error, departures = [], counts, notice, today } = {}) {
  values ??= tour ?? {
    category: 'domestic', days: 1, published: true, price_mode: 'person', sort_order: 0,
  };
  const services = values.servicesParsed ?? parseServices(values.services);
  const heading = tour ? tour.title : 'Yangi turpaket';
  const action = `/admin/turlar/${tour ? tour.id : 'yangi'}`;
  return adminShell(heading, 'turlar', `
    <form method="post" enctype="multipart/form-data" action="${action}" class="tour-editor" data-tour-editor>
      ${alert(error)}
      <section class="admin-panel editor">
        <h2>${icon('image')} Rasmlar</h2>
        <div class="image-fields">
          ${imageField({ name: 'photo', label: 'Kartochka rasmi', current: tour?.image, size: '1200×800 px', hint: 'Katalog kartochkasi va slayder yonidagi kichik kartochkada ko‘rinadi.', category: values.category })}
          ${imageField({ name: 'background', label: 'Reklama / orqa fon rasmi', current: tour?.background, size: '1920×1080 px', hint: 'Bosh sahifa slayderida shu tur tanlanganda butun ekran foni bo‘ladi va tur sahifasining tepasida chiqadi.', category: values.category })}
        </div>
        <label class="checkbox"><input type="checkbox" name="illustration" ${checked(values.illustration)}> Rasm haqiqiy surat emas, illyustratsiya («Illyustratsiya» belgisi chiqadi)</label>
      </section>

      <section class="admin-panel editor">
        <h2>${icon('pin')} Asosiy ma’lumotlar</h2>
        ${field('Turpaket nomi', 'title', values, `required maxlength="${tourTextLimits.title}" placeholder="Boysun tog‘lari"`)}
        <div class="form-grid">
          <label>Bo‘lim
            <select name="category" required>
              ${Object.entries(categoryNames).map(([key, label]) => `<option value="${key}" ${selected(values.category === key)}>${label}</option>`).join('')}
            </select>
          </label>
          ${field('Manzil', 'location', values, `required maxlength="${tourTextLimits.location}" placeholder="Boysun yoki Istanbul, Turkiya"`)}
        </div>
        <div class="form-grid">
          ${field('Davomiyligi (kun)', 'days', values, 'type="number" required min="1" max="30" inputmode="numeric"')}
          ${field('Kimlar uchun', 'audience', values, `maxlength="${tourTextLimits.audience}" placeholder="Talabalar va o‘qituvchilar guruhi"`, 'Ixtiyoriy. Kartochkada ko‘rinadi.')}
        </div>
        ${area('Qisqa tavsif', 'summary', values, { limit: tourTextLimits.summary, required: true, rows: 2 })}
        ${area('Sayohat dasturi', 'itinerary', values, { limit: tourTextLimits.itinerary, required: true, rows: 6, help: 'Har bir kun yoki bosqichni yangi qatorda yozing.' })}
      </section>

      <section class="admin-panel editor">
        <h2>${icon('wallet')} Narx va narx tarkibi</h2>
        <div class="form-grid">
          <label>Narx turi
            <select name="price_mode" data-price-mode>
              ${Object.entries(priceModes).map(([key, label]) => `<option value="${key}" ${selected((values.price_mode ?? 'person') === key)}>${label}</option>`).join('')}
            </select>
            <small>«Narx so‘rov asosida» tanlansa, bron o‘rniga guruh so‘rovi formasi chiqadi.</small>
          </label>
          ${field('Narx (so‘m)', 'price', { price: values.price_mode === 'request' && !Number(values.price) ? '' : values.price }, 'type="number" min="1000" max="1000000000" step="1000" inputmode="numeric" data-price-input', 'Kishi boshiga yoki butun guruh uchun, narx turiga qarab.')}
        </div>
        <div class="service-table" role="group" aria-label="Xizmatlar">
          ${Object.entries(serviceNames).map(([key, name]) => `<div class="service-row">
            <strong>${name}</strong>
            <select name="service_${key}" aria-label="${name}: holati">
              ${Object.entries(serviceStates).map(([state, label]) => `<option value="${state}" ${selected(services[key].status === state)}>${label}</option>`).join('')}
            </select>
            <input name="service_${key}_note" maxlength="${SERVICE_NOTE_LIMIT}" aria-label="${name}: izoh" placeholder="Izoh, masalan: kuniga 2 mahal" value="${escapeHtml(services[key].note)}">
          </div>`).join('')}
        </div>
        <div class="form-grid">
          ${area('Narxga kiradi (boshqa)', 'included', values, { limit: tourTextLimits.included, help: 'Har bir bandni yangi qatorda yozing.' })}
          ${area('Alohida to‘lanadi (boshqa)', 'excluded', values, { limit: tourTextLimits.excluded, help: 'Masalan: aviachiptalar, shaxsiy xarajatlar.' })}
        </div>
      </section>

      <section class="admin-panel editor">
        <h2>${icon('globe')} Tarjimalar</h2>
        <p class="fine-print">Tarjima bo‘sh qoldirilsa, o‘zbekcha matn ko‘rsatiladi.</p>
        ${['en', 'de'].map((language) => {
          const text = translations?.[language] ?? translatedTourFields(tour, language);
          const fields = Object.fromEntries(Object.entries(text).map(([key, value]) => [`${language}_${key}`, value]));
          return `<details class="translation">
            <summary lang="${language}">${languages[language]}</summary>
            <div class="translation-inputs">
              <div class="form-grid">
                ${field('Turpaket nomi', `${language}_title`, fields, `maxlength="${tourTextLimits.title}"`)}
                ${field('Manzil', `${language}_location`, fields, `maxlength="${tourTextLimits.location}"`)}
              </div>
              ${field('Kimlar uchun', `${language}_audience`, fields, `maxlength="${tourTextLimits.audience}"`)}
              ${area('Qisqa tavsif', `${language}_summary`, fields, { limit: tourTextLimits.summary })}
              ${area('Sayohat dasturi', `${language}_itinerary`, fields, { limit: tourTextLimits.itinerary })}
              <div class="form-grid">
                ${area('Narxga kiradi (boshqa)', `${language}_included`, fields, { limit: tourTextLimits.included })}
                ${area('Alohida to‘lanadi (boshqa)', `${language}_excluded`, fields, { limit: tourTextLimits.excluded })}
              </div>
            </div>
          </details>`;
        }).join('')}
      </section>

      <section class="admin-panel editor">
        <h2>${icon('eye')} Ko‘rinish</h2>
        <div class="editor-flags">
          <label class="checkbox"><input type="checkbox" name="published" ${checked(values.published)}> Saytda e’lon qilish</label>
          <label class="checkbox"><input type="checkbox" name="featured" ${checked(values.featured)}> Reklama slayderida ko‘rsatish</label>
          <label class="checkbox"><input type="checkbox" name="sample" ${checked(values.sample)}> Namunaviy dastur (sinov broni, to‘lovsiz)</label>
        </div>
        ${field('Tartib raqami', 'sort_order', values, 'type="number" min="0" max="9999" inputmode="numeric"', 'Kichik raqam oldinda turadi.')}
      </section>

      <div class="form-actions sticky-actions">
        <button class="button button--primary" type="submit">${icon('check')} Saqlash</button>
        ${tour ? `<a class="button button--outline" href="/turlar/${tour.id}" target="_blank" rel="noopener">${icon('eye')} Saytda ko‘rish</a>` : ''}
        <a class="button button--outline" href="/admin">Ortga</a>
      </div>
    </form>
    ${tour ? departuresPanel(tour, departures, today) : `<p class="admin-lead">${icon('calendar')}<span>Safar sanalari va joylar sonini turpaket saqlangandan keyin qo‘shasiz.</span></p>`}
  `, { counts, notice });
}

function departuresPanel(tour, departures, today) {
  const row = (departure) => `<li class="departure-row${departure.remaining <= 0 ? ' is-full' : ''}">
    <form method="post" action="/admin/sanalar/${departure.id}" class="departure-form">
      <label>Sana <input type="date" name="date" required value="${departure.date}"></label>
      <label>Vaqt <input type="time" name="time" value="${escapeHtml(departure.time)}"></label>
      <label class="wide">Yig‘ilish joyi <input name="meeting_point" maxlength="150" value="${escapeHtml(departure.meeting_point)}"></label>
      <label>Joylar <input type="number" name="seats" min="1" max="500" required value="${departure.seats}"></label>
      <div class="departure-stats">
        <span>Tasdiqlangan: <b>${departure.confirmed}</b></span>
        ${departure.pending ? `<span>Kutilmoqda: <b>${departure.pending}</b></span>` : ''}
        <span class="${departure.remaining <= 0 ? 'seats--full' : ''}">${departure.remaining <= 0 ? 'Joylar to‘lgan' : `Bo‘sh: <b>${departure.remaining}</b>`}</span>
      </div>
      <div class="departure-actions">
        <button class="button button--outline button--small" type="submit">${icon('check')} Saqlash</button>
        <button class="button button--danger button--small" type="submit" name="delete" value="1" data-confirm="Bu sanani o‘chirasizmi? Unga bog‘langan bronlar saqlanib qoladi.">${icon('trash')}</button>
      </div>
    </form>
  </li>`;
  return `<section class="admin-panel editor" id="sanalar">
    <h2>${icon('calendar')} Safar sanalari va joylar</h2>
    <p class="fine-print">Har bir sana uchun joylar sonini belgilang. Bron tasdiqlanganda bo‘sh joylar avtomatik kamayadi. Joylar to‘lgan sanaga yangi bron qabul qilinmaydi. Sana kiritilmasa, mijoz sanani o‘zi tanlaydi.</p>
    ${departures.length ? `<ul class="departure-list">${departures.map(row).join('')}</ul>` : '<p class="empty">Hozircha sana qo‘shilmagan.</p>'}
    <form method="post" action="/admin/turlar/${tour.id}/sana" class="departure-form departure-form--new">
      <label>Sana <input type="date" name="date" required min="${today}"></label>
      <label>Vaqt <input type="time" name="time" value="08:00"></label>
      <label class="wide">Yig‘ilish joyi <input name="meeting_point" maxlength="150" placeholder="TerDU bosh binosi oldi"></label>
      <label>Joylar <input type="number" name="seats" min="1" max="500" required value="15"></label>
      <div class="departure-actions"><button class="button button--primary button--small" type="submit">${icon('plus')} Sana qo‘shish</button></div>
    </form>
  </section>`;
}

function bookingRow(booking, page) {
  return `<li class="admin-card admin-booking">
    <div>
      <span class="admin-code">${booking.code}</span>
      <h3>${escapeHtml(booking.tour_title)}</h3>
      <p>${readableDate(booking.date, 'uz')}${booking.departure_time ? ` · ${escapeHtml(booking.departure_time)}` : ''} · ${booking.people} kishi · ${money(booking.total)}</p>
      ${booking.departure_id ? `<p class="fine-print">${booking.departure_seats ? `Sana joylari: ${booking.departure_seats}, band (tasdiqlangan): ${booking.departure_taken}` : 'Bu sana o‘chirilgan'}</p>` : ''}
      <div class="inline-tags">
        <span class="tag state--${booking.status}">${statusNames[booking.status]}</span>
        ${booking.sample ? '<span class="tag tag--sample">Sinov broni</span>' : ''}
        ${!booking.sample && booking.paid ? '<span class="tag state--confirmed">To‘langan</span>' : ''}
      </div>
    </div>
    <div class="admin-customer">
      <strong>${escapeHtml(booking.customer)}</strong>
      <a href="${telHref(booking.phone)}">${icon('phone')} ${escapeHtml(booking.phone)}</a>
      <small>${dateTime.format(new Date(booking.created_at))}</small>
    </div>
    <form class="update-booking" method="post" action="/admin/bronlar/${booking.code}">
      <input type="hidden" name="page" value="${page}">
      <label>Bron holati
        <select name="status">
          ${Object.entries(statusNames).map(([key, label]) => `<option value="${key}" ${selected(key === booking.status)}>${label}</option>`).join('')}
        </select>
      </label>
      ${booking.sample ? '' : `<label class="checkbox"><input type="checkbox" name="paid" ${checked(booking.paid)}> To‘lov qabul qilingan</label>`}
      <button class="button button--outline button--small" type="submit">${icon('check')} Saqlash</button>
    </form>
  </li>`;
}

export function adminBookings(bookings, { page, hasNext, notice, error, counts }) {
  return adminShell('Bronlar', 'bronlar', `
    <div class="admin-panel">
      <p class="fine-print">Bronni «Tasdiqlangan» qilsangiz, safar sanasidagi bo‘sh joylar shu bron kishilari soniga kamayadi. Joy yetmasa, tasdiqlash rad etiladi.</p>
      ${bookings.length ? `<ul class="admin-list">${bookings.map((booking) => bookingRow(booking, page)).join('')}</ul>`
        : '<p class="empty">Bu sahifada bronlar yo‘q.</p>'}
      ${pagination('bronlar', page, hasNext)}
    </div>
  `, { notice, error, counts });
}

export function adminGroups(requests, { page, hasNext, notice, counts }) {
  return adminShell('Guruh so‘rovlari', 'guruhlar', `
    <div class="admin-panel">
      <p class="fine-print">O‘qituvchilar va guruh rahbarlari yuborgan taklif so‘rovlari. Yangilari tepada.</p>
      ${requests.length ? `<ul class="admin-list">${requests.map((item) => `<li class="admin-card admin-booking${item.status === 'new' ? ' is-new' : ''}">
        <div>
          <div class="inline-tags">
            <span class="tag ${item.status === 'new' ? 'state--pending' : item.status === 'contacted' ? 'state--confirmed' : 'state--cancelled'}">${groupStatuses[item.status]}</span>
            <span class="tag">${icon('users')} ${item.participants} kishi</span>
          </div>
          <h3>${escapeHtml(item.organization)}</h3>
          <p><b>Dastur:</b> ${item.tour_title ? escapeHtml(item.tour_title) : 'Tanlanmagan'}</p>
          <p><b>Taxminiy sana:</b> ${readableDate(item.travel_date, 'uz')}</p>
          ${item.message ? `<p class="admin-message-text">${escapeHtml(item.message)}</p>` : ''}
          <p class="fine-print">${dateTime.format(new Date(item.created_at))} · ${escapeHtml(item.language.toUpperCase())}</p>
        </div>
        <div class="admin-customer">
          <strong>${escapeHtml(item.leader)}</strong>
          <a href="${telHref(item.phone)}">${icon('phone')} ${escapeHtml(item.phone)}</a>
          ${item.email ? `<a href="mailto:${escapeHtml(item.email)}">${icon('mail')} ${escapeHtml(item.email)}</a>` : ''}
        </div>
        <form class="update-booking" method="post" action="/admin/guruhlar/${item.id}">
          <input type="hidden" name="page" value="${page}">
          <label>Holati
            <select name="status">
              ${Object.entries(groupStatuses).map(([key, label]) => `<option value="${key}" ${selected(key === item.status)}>${label}</option>`).join('')}
            </select>
          </label>
          <button class="button button--outline button--small" type="submit">${icon('check')} Saqlash</button>
        </form>
      </li>`).join('')}</ul>` : '<p class="empty">Hozircha guruh so‘rovlari yo‘q.</p>'}
      ${pagination('guruhlar', page, hasNext)}
    </div>
  `, { notice, counts });
}

const tourOptions = (tours, current) => tours.map((tour) => `<option value="${tour.id}" ${selected(tour.id === current)}>${escapeHtml(tour.title)}</option>`).join('');

export function adminReviews(reviews, { tours, page, hasNext, notice, error, counts, values = {} }) {
  return adminShell('Sayohatchilar fikrlari', 'fikrlar', `
    <div class="admin-panel">
      <p class="fine-print">Mijozlar bron sahifasidan fikr yuboradi. Fikr faqat «Tasdiqlangan» holatida tur sahifasida chiqadi. Kerak bo‘lsa, fikrni boshqa turga biriktiring.</p>
      ${reviews.length ? `<ul class="admin-list">${reviews.map((review) => `<li class="admin-card admin-review${review.status === 'pending' ? ' is-new' : ''}">
        <div>
          <div class="inline-tags">
            <span class="tag ${review.status === 'approved' ? 'state--confirmed' : review.status === 'pending' ? 'state--pending' : 'state--cancelled'}">${reviewStatuses[review.status]}</span>
            ${review.photos.length ? `<span class="tag ${review.photo_consent ? '' : 'tag--warn'}">${icon('image')} ${review.photos.length} ta surat${review.photo_consent ? ' · rozilik bor' : ' · rozilik yo‘q'}</span>` : ''}
            ${review.booking_code ? `<span class="tag">${review.booking_code}</span>` : '<span class="tag">Admin qo‘shgan</span>'}
          </div>
          <blockquote class="admin-message-text">${escapeHtml(review.text)}</blockquote>
          <p><b>${escapeHtml(review.name)}</b> · ${dateTime.format(new Date(review.created_at))}</p>
          ${review.photos.length ? `<div class="review-photos">${review.photos.map((photo) => `<a href="${escapeHtml(photo)}" target="_blank" rel="noopener"><img src="${escapeHtml(photo)}" alt="Sayohatchi surati" loading="lazy"></a>`).join('')}</div>` : ''}
        </div>
        <form class="update-booking" method="post" action="/admin/fikrlar/${review.id}">
          <input type="hidden" name="page" value="${page}">
          <label>Turpaket
            <select name="tour">${tourOptions(tours, review.tour_id)}</select>
          </label>
          <label>Holati
            <select name="status">
              ${Object.entries(reviewStatuses).map(([key, label]) => `<option value="${key}" ${selected(key === review.status)}>${label}</option>`).join('')}
            </select>
          </label>
          <div class="departure-actions">
            <button class="button button--outline button--small" type="submit">${icon('check')} Saqlash</button>
            <button class="button button--danger button--small" type="submit" name="delete" value="1" data-confirm="Fikr va uning suratlari o‘chiriladi. Davom etasizmi?">${icon('trash')}</button>
          </div>
        </form>
      </li>`).join('')}</ul>` : '<p class="empty">Hozircha fikrlar yo‘q.</p>'}
      ${pagination('fikrlar', page, hasNext)}
    </div>
    <section class="admin-panel editor" id="fikr-qoshish">
      <h2>${icon('plus')} Fikr qo‘shish</h2>
      <p class="fine-print">Mijoz fikrini Telegram yoki telefon orqali olgan bo‘lsangiz, shu yerdan qo‘shing. Suratlarni faqat egasining roziligi bilan yuklang.</p>
      <form method="post" enctype="multipart/form-data" action="/admin/fikrlar/yangi" class="stack-form">
        <div class="form-grid">
          <label>Turpaket <select name="tour" required>${tourOptions(tours, values.tour)}</select></label>
          ${field('Sayohatchi ismi', 'name', values, 'required maxlength="80"')}
        </div>
        ${area('Fikr matni', 'text', values, { limit: 800, required: true })}
        <label>Suratlar (3 tagacha, har biri 5 MB gacha)
          <input type="file" name="photos" accept="image/jpeg,image/png,image/webp" multiple data-preview-list="admin-review-previews">
        </label>
        <div class="upload-previews" id="admin-review-previews"></div>
        <label class="checkbox"><input type="checkbox" name="consent" ${checked(values.consent)}> Sayohatchi suratlarni saytda e’lon qilishga rozilik bergan</label>
        <label class="checkbox"><input type="checkbox" name="approve" checked> Darhol tasdiqlash</label>
        <button class="button button--primary" type="submit">${icon('check')} Qo‘shish</button>
      </form>
    </section>
  `, { notice, error, counts });
}

export function adminHomeMedia(media, { notice, error, counts, featured }) {
  return adminShell('Bosh sahifa', 'bosh', `
    <p class="admin-lead">${icon('star')}<span>Reklama slayderida <b>${featured}</b> ta turpaket. Slayderdagi har bir turpaketning foni — uning «Reklama / orqa fon rasmi». Uni <a href="/admin?bolim=turlar">turpaketni tahrirlash</a> sahifasida yuklaysiz.</span></p>
    <div class="media-grid">
      ${Object.entries(homeMediaSlots).map(([slot, info]) => {
        const current = media[slot];
        const previewId = `preview-${slot}`;
        const audio = info.kind === 'audio';
        return `<form class="admin-panel media-slot" method="post" enctype="multipart/form-data" action="/admin/bosh/${slot}">
          <h2>${icon(audio ? 'music' : 'image')} ${info.label}</h2>
          <div class="image-preview${audio ? ' image-preview--audio' : ''}">
            ${audio ? `<audio id="${previewId}" controls preload="none" ${current ? `src="${escapeHtml(current)}"` : 'hidden'}></audio>${current ? '' : `<span class="photo-placeholder" data-placeholder-for="${previewId}">${icon('music')}<small>Musiqa yuklanmagan</small></span>`}`
              : current ? `<img id="${previewId}" src="${escapeHtml(current)}" alt="${info.label}">`
                : `<img id="${previewId}" alt="${info.label}" hidden><span class="photo-placeholder" data-placeholder-for="${previewId}">${icon('image')}<small>Rasm yuklanmagan</small></span>`}
          </div>
          <p class="fine-print">${info.hint}</p>
          <label class="file-button">${icon('upload')} <span>${current ? 'Almashtirish' : 'Fayl tanlash'}</span>
            <input type="file" name="file" required accept="${audio ? 'audio/mpeg,.mp3' : 'image/jpeg,image/png,image/webp'}" data-preview="${previewId}" data-max="${audio ? 16777216 : 5242880}">
          </label>
          <div class="departure-actions">
            <button class="button button--primary button--small" type="submit">${icon('check')} Yuklash</button>
            ${current ? `<button class="button button--danger button--small" type="submit" name="remove" value="1" formnovalidate data-confirm="Faylni o‘chirasizmi?">${icon('trash')} O‘chirish</button>` : ''}
          </div>
        </form>`;
      }).join('')}
    </div>
  `, { notice, error, counts });
}

export function adminPayment({ values = {}, notice, error, counts } = {}) {
  return adminShell('To‘lov sozlamalari', 'tolov', `
    <article class="admin-panel editor">
      <h2>To‘lov rekvizitlari</h2>
      <p>Bu ma’lumotlar mijozlarga faol turpaketlarda ko‘rinadi. Rekvizitlarni yashirish uchun maydonlarni bo‘sh qoldirib saqlang.</p>
      <form method="post" action="/admin/tolov" class="stack-form">
        ${field('Qabul qiluvchi', 'recipient', values, 'maxlength="150" placeholder="Tashkilot yoki tadbirkor nomi"')}
        ${field('Hisob raqami yoki boshqa rekvizit', 'account', values, 'maxlength="150"')}
        ${area('Mijozga qo‘shimcha ko‘rsatma', 'note', values, { limit: 700 })}
        <button class="button button--primary" type="submit">${icon('check')} Saqlash</button>
      </form>
    </article>
  `, { notice, error, counts });
}

export function adminMessages(messages, { page, hasNext, notice, counts }) {
  return adminShell('Xabarlar', 'murojaatlar', `
    <div class="admin-panel">
      <p class="fine-print">Saytning «Aloqa» bo‘limidagi forma orqali yuborilgan xabarlar. Javob berilmaganlari tepada.</p>
      ${messages.length ? `<ul class="admin-list">${messages.map((item) => {
        const replyLink = item.reply_to.includes('@')
          ? `<a href="mailto:${escapeHtml(item.reply_to)}">${icon('mail')} ${escapeHtml(item.reply_to)}</a>`
          : `<a href="${telHref(item.reply_to)}">${icon('phone')} ${escapeHtml(item.reply_to)}</a>`;
        return `<li class="admin-card admin-booking${item.handled ? ' is-handled' : ' is-new'}">
          <div>
            <span class="tag ${item.handled ? 'state--confirmed' : 'state--pending'}">${item.handled ? 'Javob berilgan' : 'Yangi'}</span>
            <p class="admin-message-text">${escapeHtml(item.message)}</p>
            <p class="fine-print">${dateTime.format(new Date(item.created_at))} · ${escapeHtml(item.language.toUpperCase())}</p>
          </div>
          <div class="admin-customer"><strong>${escapeHtml(item.name)}</strong>${replyLink}</div>
          <form class="update-booking" method="post" action="/admin/murojaatlar/${item.id}">
            <input type="hidden" name="page" value="${page}">
            <label class="checkbox"><input type="checkbox" name="handled" ${checked(item.handled)}> Javob berildi</label>
            <button class="button button--outline button--small" type="submit">${icon('check')} Saqlash</button>
          </form>
        </li>`;
      }).join('')}</ul>` : '<p class="empty">Hozircha xabarlar yo‘q.</p>'}
      ${pagination('murojaatlar', page, hasNext)}
    </div>
  `, { notice, counts });
}
