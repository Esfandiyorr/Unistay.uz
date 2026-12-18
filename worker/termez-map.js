import { escapeHtml, icon } from './ui.js';
import { translate } from './i18n.js';
import { termezLunch, termezStart, termezStops } from './termez-stops.js';

// Tours whose page shows the 2D route map.
export const mapTours = new Set(['termiz-6-yonalish']);

// The river line is approximate and drawn only for orientation.
const river = [
  [37.196, 67.335], [37.205, 67.29], [37.214, 67.25], [37.23, 67.215],
  [37.248, 67.196], [37.261, 67.185], [37.275, 67.176], [37.296, 67.158],
];

const WIDTH = 1000;
const PAD = 70;
const all = [termezStart.gps, ...termezStops.map((stop) => stop.gps)];
const minLat = Math.min(...all.map(([lat]) => lat));
const maxLat = Math.max(...all.map(([lat]) => lat));
const minLon = Math.min(...all.map(([, lon]) => lon));
const maxLon = Math.max(...all.map(([, lon]) => lon));
const lonScale = Math.cos(((minLat + maxLat) / 2) * Math.PI / 180);
const scale = (WIDTH - PAD * 2) / ((maxLon - minLon) * lonScale);
const HEIGHT = Math.round((maxLat - minLat) * scale + PAD * 2);
const point = ([lat, lon]) => [
  Math.round(PAD + (lon - minLon) * lonScale * scale),
  Math.round(PAD + (maxLat - lat) * scale),
];

// Label placement around each marker: [dx, dy, text-anchor].
const labelAt = {
  qirqqiz: [-22, -20, 'end'],
  'sulton-saodat': [10, 46, 'end'],
  zurmala: [0, -26, 'middle'],
  fayoztepa: [24, 6, 'start'],
  qoratepa: [24, 6, 'start'],
  'termiz-ota': [24, 6, 'start'],
};

const pick = (text, language) => text[language] ?? text.en ?? text.uz;
const minutes = (value, language) => `${value} ${translate(language, 'daqiqa')}`;

function mapSvg(language) {
  const t = (text) => translate(language, text);
  const start = point(termezStart.gps);
  const stops = termezStops.map((stop) => ({ ...stop, xy: point(stop.gps) }));
  const route = [start, ...stops.map((stop) => stop.xy)].map(([x, y]) => `${x},${y}`).join(' ');
  const back = [stops.at(-1).xy, start].map(([x, y]) => `${x},${y}`).join(' ');
  const riverPath = river.map(point).map(([x, y], index) => `${index ? 'L' : 'M'}${x} ${y}`).join(' ');
  return `<svg class="route-map-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-labelledby="route-map-title route-map-desc">
    <title id="route-map-title">${t('Termiz: 6 ta tarixiy bekat xaritasi')}</title>
    <desc id="route-map-desc">${t('Bekatlar tashrif tartibida raqamlangan. Qaytish yo‘li uzuq chiziq bilan ko‘rsatilgan.')}</desc>
    <defs>
      <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0v40" fill="none" stroke="currentColor" stroke-opacity=".07"/></pattern>
    </defs>
    <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#map-grid)"/>
    <path class="route-river" d="${riverPath}"/>
    <text class="route-river-label" x="${point([37.226, 67.236])[0]}" y="${point([37.226, 67.236])[1]}" transform="rotate(-32 ${point([37.226, 67.236]).join(' ')})">${t('Amudaryo')}</text>
    <text class="route-country" x="${point([37.205, 67.2])[0]}" y="${point([37.205, 67.2])[1]}">${t('Afg‘oniston')}</text>
    <polyline class="route-line" points="${route}"/>
    <polyline class="route-line route-line--back" points="${back}"/>
    <g class="route-start">
      <circle cx="${start[0]}" cy="${start[1]}" r="17"/>
      <path transform="translate(${start[0] - 9} ${start[1] - 9}) scale(.75)" d="M3 11 12 4l9 7M5 10v9h14v-9M10 19v-5h4v5"/>
      <text x="${start[0] - 26}" y="${start[1] + 6}" text-anchor="end">${escapeHtml(pick(termezStart.name, language))}</text>
    </g>
    ${stops.map((stop, index) => {
      const [dx, dy, anchor] = labelAt[stop.id];
      const [x, y] = stop.xy;
      return `<a class="route-stop" href="#bekat-${stop.id}" data-stop="${stop.id}" aria-label="${index + 1}. ${escapeHtml(pick(stop.name, language))}, ${stop.time}">
        <circle cx="${x}" cy="${y}" r="19"/>
        <text class="route-stop-number" x="${x}" y="${y + 6}">${index + 1}</text>
        <text class="route-stop-label" x="${x + dx}" y="${y + dy}" text-anchor="${anchor}">${escapeHtml(pick(stop.short, language))} · ${stop.time}</text>
      </a>`;
    }).join('')}
  </svg>`;
}

function stopCard(stop, index, language) {
  const t = (text) => translate(language, text);
  return `<details class="route-step" id="bekat-${stop.id}" data-stop-card="${stop.id}">
    <summary>
      <span class="route-step-number">${index + 1}</span>
      <span class="route-step-title"><strong>${escapeHtml(pick(stop.short, language))}</strong><small>${stop.time} · ${minutes(stop.stay, language)}</small></span>
      ${icon('down', 'route-step-toggle')}
    </summary>
    <div class="route-step-body">
      <figure>
        <img src="${stop.photo}" alt="${escapeHtml(pick(stop.name, language))}" width="640" height="420" loading="lazy">
        <figcaption>${t('Surat')}: <a href="${escapeHtml(stop.credit.source)}" target="_blank" rel="noopener">${escapeHtml(stop.credit.author)}</a>, ${escapeHtml(stop.credit.license)}</figcaption>
      </figure>
      <h4>${escapeHtml(pick(stop.name, language))}</h4>
      <p class="route-step-era">${escapeHtml(pick(stop.era, language))}</p>
      <p>${escapeHtml(pick(stop.intro, language))}</p>
      <dl>
        <div><dt>${t('Tashrif vaqti')}</dt><dd>${stop.time} · ${minutes(stop.stay, language)}</dd></div>
        <div><dt>${t('Ish vaqti')}</dt><dd>${escapeHtml(pick(stop.hours, language))}</dd></div>
      </dl>
      <p class="route-step-fact">${escapeHtml(pick(stop.fact, language))}</p>
    </div>
  </details>`;
}

export function termezMapSection(language) {
  const t = (text) => translate(language, text);
  const lunchIndex = termezStops.findIndex((stop) => stop.id === termezLunch.after);
  return `<section class="route-map" id="xarita" aria-labelledby="route-map-heading">
    <div class="section-title">
      <p class="eyebrow">${t('2D XARITA')}</p>
      <h2 id="route-map-heading">${t('Kunlik reja va yo‘nalish')}</h2>
      <p>${t('Bekatni bosing: ma’lumot, surat va tashrif vaqti ochiladi.')}</p>
    </div>
    <div class="route-map-grid">
      <figure class="route-map-canvas">
        ${mapSvg(language)}
        <figcaption>
          <span><i class="route-key route-key--line"></i>${t('Sayohat yo‘li')}</span>
          <span><i class="route-key route-key--back"></i>${t('Qaytish yo‘li')}</span>
          <span>${t('Joylashuvlar taxminiy, xarita sxematik.')}</span>
        </figcaption>
      </figure>
      <ol class="route-plan">
        <li class="route-plan-edge">${icon('pin')}<span><strong>${termezStart.time}</strong> ${t('Jo‘nash')}: ${escapeHtml(pick(termezStart.name, language))}</span></li>
        ${termezStops.map((stop, index) => `<li>${stopCard(stop, index, language)}</li>${index === lunchIndex
          ? `<li class="route-plan-edge">${icon('clock')}<span><strong>${termezLunch.time}</strong> ${t('Tushlik')} · ${minutes(termezLunch.stay, language)}</span></li>` : ''}`).join('')}
        <li class="route-plan-edge route-plan-edge--back">${icon('back')}<span><strong>${termezStart.back}</strong> ${t('Qaytish')}: ${escapeHtml(pick(termezStart.name, language))}</span></li>
      </ol>
    </div>
  </section>`;
}
