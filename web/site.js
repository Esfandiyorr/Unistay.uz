const root = document.documentElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

// ---------- Music ----------
const music = $('[data-music]');
const musicToggle = $('[data-music-toggle]');
function showMusicState() {
  if (!musicToggle) return;
  const playing = music && !music.paused;
  musicToggle.setAttribute('aria-pressed', String(playing));
  musicToggle.classList.toggle('is-playing', playing);
  musicToggle.setAttribute('aria-label', playing ? musicToggle.dataset.labelStop : musicToggle.dataset.labelPlay);
}
async function playMusic() {
  if (!music) return;
  try {
    music.volume = 0.6;
    await music.play();
  } catch {
    // The browser refused to play; the button stays available.
  }
  showMusicState();
}
if (music && musicToggle) {
  musicToggle.addEventListener('click', () => {
    if (music.paused) playMusic();
    else {
      music.pause();
      showMusicState();
    }
  });
  music.addEventListener('pause', showMusicState);
  music.addEventListener('play', showMusicState);
}

// ---------- Hero slider ----------
const hero = $('[data-hero]');
let slider;
if (hero) {
  const slides = $$('[data-slide]', hero);
  const layers = $$('[data-layer]', hero);
  const dots = $$('.hero-dot', hero);
  const railCards = $$('.rail-card', hero);
  const counter = $('[data-counter]', hero);
  const progress = $('[data-progress]', hero);
  const pauseButton = $('[data-pause]', hero);
  const rail = $('[data-rail]', hero);
  const DELAY = 10000;
  let index = 0;
  let front = 0;
  let timer;
  let paused = reducedMotion;
  let started = false;

  const preload = (src) => { if (src) { const image = new Image(); image.src = src; } };
  const restartProgress = () => {
    if (!progress) return;
    progress.classList.remove('is-running');
    void progress.offsetWidth;
    if (!paused && started) progress.classList.add('is-running');
  };
  const schedule = () => {
    window.clearTimeout(timer);
    if (paused || !started || slides.length < 2 || document.hidden) return;
    timer = window.setTimeout(() => show(index + 1), DELAY);
    restartProgress();
  };
  const setBackground = (src) => {
    const current = layers[front];
    if (!src) {
      layers.forEach((layer) => layer.classList.remove('is-visible'));
      return;
    }
    if (current.getAttribute('src') === src && current.classList.contains('is-visible')) return;
    const next = layers[1 - front];
    const reveal = () => {
      next.classList.add('is-visible');
      current.classList.remove('is-visible');
      front = 1 - front;
    };
    next.onload = reveal;
    next.onerror = reveal;
    next.src = src;
    if (next.complete && next.naturalWidth) { next.onload = null; reveal(); }
  };
  function show(target, { focus = false } = {}) {
    index = (target + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== index;
      slide.classList.toggle('is-active', i === index);
    });
    [...dots, ...railCards].forEach((button) => {
      if (Number(button.dataset.goto) === index) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    if (counter) counter.textContent = `${index + 1} / ${slides.length}`;
    setBackground(slides[index].dataset.background);
    preload(slides[(index + 1) % slides.length].dataset.background);
    const card = railCards[index];
    if (card && rail) rail.scrollTo({ left: card.offsetLeft - rail.offsetLeft - 8, behavior: reducedMotion ? 'auto' : 'smooth' });
    if (focus) slides[index].querySelector('a')?.focus({ preventScroll: true });
    schedule();
  }
  const setPaused = (value) => {
    paused = value;
    if (pauseButton) {
      pauseButton.setAttribute('aria-pressed', String(paused));
      pauseButton.setAttribute('aria-label', paused ? pauseButton.dataset.labelPlay : pauseButton.dataset.labelPause);
      pauseButton.classList.toggle('is-paused', paused);
    }
    if (paused) {
      window.clearTimeout(timer);
      progress?.classList.remove('is-running');
    } else schedule();
  };

  $$('[data-goto]', hero).forEach((button) => button.addEventListener('click', () => show(Number(button.dataset.goto))));
  $('[data-prev]', hero)?.addEventListener('click', () => show(index - 1));
  $('[data-next]', hero)?.addEventListener('click', () => show(index + 1));
  pauseButton?.addEventListener('click', () => setPaused(!paused));
  hero.addEventListener('keydown', (event) => {
    if (event.target.closest('input, textarea, select')) return;
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
  // Swipe on phones.
  let startX = null;
  let startY = 0;
  hero.addEventListener('touchstart', (event) => {
    if (event.target.closest('[data-rail]')) return;
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  }, { passive: true });
  hero.addEventListener('touchend', (event) => {
    if (startX === null) return;
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    startX = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
  }, { passive: true });
  document.addEventListener('visibilitychange', () => (document.hidden ? window.clearTimeout(timer) : schedule()));

  slider = {
    start() {
      if (started) return;
      started = true;
      setPaused(paused);
    },
  };
  if (slides.length) {
    preload(slides[1 % slides.length]?.dataset.background);
    if (pauseButton && paused) setPaused(true);
  }
}

// ---------- Welcome screen ----------
const intro = $('[data-intro]');
function closeIntro() {
  root.classList.remove('intro-on');
  root.classList.add('intro-done');
  slider?.start();
}
if (intro && root.classList.contains('intro-on')) {
  const start = $('[data-intro-start]', intro);
  start.focus({ preventScroll: true });
  start.addEventListener('click', () => {
    try { window.sessionStorage.setItem('unistay:intro', '1'); } catch { /* private mode */ }
    playMusic();
    if (reducedMotion) closeIntro();
    else {
      root.classList.add('intro-leaving');
      window.setTimeout(() => {
        root.classList.remove('intro-leaving');
        closeIntro();
      }, 900);
    }
  });
  intro.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') { event.preventDefault(); start.focus(); }
  });
} else {
  slider?.start();
}

// ---------- Catalog tabs ----------
const tabs = $$('[data-tab]');
if (tabs.length) {
  const panels = $$('[data-panel]');
  const categories = new Set(tabs.map((tab) => tab.dataset.tab));
  const localeLinks = $$('.language-nav a');
  const apply = (selected, { focus = false } = {}) => {
    tabs.forEach((tab) => {
      const active = tab.dataset.tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    });
    panels.forEach((panel) => { panel.hidden = panel.dataset.panel !== selected; });
    $$('[data-tab-link]').forEach((link) => {
      if (link.dataset.tabLink === selected) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    localeLinks.forEach((link) => {
      const url = new URL(link.href);
      if (selected === 'domestic') url.searchParams.delete('tur');
      else url.searchParams.set('tur', selected);
      url.hash = '#turpaketlar';
      link.href = url.href;
    });
  };
  const select = (selected, href, { focus = false, scroll = false } = {}) => {
    apply(selected, { focus });
    const url = new URL(href, window.location.href);
    url.searchParams.delete('yuborildi');
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    if (scroll) $('#turpaketlar')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };
  tabs.forEach((tab, position) => {
    tab.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      select(tab.dataset.tab, tab.href);
    });
    tab.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      const next = tabs[(position + step + tabs.length) % tabs.length];
      select(next.dataset.tab, next.href, { focus: true });
    });
  });
  $$('[data-tab-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      select(link.dataset.tabLink, link.href, { scroll: true });
    });
  });
  const initial = new URLSearchParams(window.location.search).get('tur');
  apply(categories.has(initial) ? initial : (tabs.find((tab) => tab.getAttribute('aria-selected') === 'true')?.dataset.tab ?? 'domestic'));
}

// ---------- Booking form ----------
const bookingForm = $('[data-booking-form]');
if (bookingForm) {
  const count = bookingForm.elements.namedItem('people');
  const total = $('[data-total]', bookingForm);
  const departure = $('[data-departure-select]', bookingForm);
  const separator = { uz: '\u00A0', en: ',', de: '.' }[root.lang] ?? '\u00A0';
  const update = () => {
    if (departure) {
      const remaining = Number(departure.selectedOptions[0]?.dataset.remaining ?? 20);
      count.max = String(Math.max(1, Math.min(20, remaining)));
    }
    const people = count.valueAsNumber;
    const amount = Number(bookingForm.dataset.price) * (bookingForm.dataset.perPerson === '1' ? people : 1);
    total.textContent = Number.isInteger(people) && people >= 1 && people <= Number(count.max)
      ? `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, separator)} ${bookingForm.dataset.currency}` : '—';
  };
  count.addEventListener('input', update);
  departure?.addEventListener('change', update);
  update();
}

// ---------- Route map ----------
const stopCards = $$('[data-stop-card]');
if (stopCards.length) {
  const markers = $$('[data-stop]');
  const highlight = (id) => markers.forEach((marker) => marker.classList.toggle('is-active', marker.dataset.stop === id));
  const open = (id, scroll) => {
    stopCards.forEach((card) => { card.open = card.dataset.stopCard === id; });
    highlight(id);
    const card = stopCards.find((item) => item.dataset.stopCard === id);
    if (scroll && card) card.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
  };
  markers.forEach((marker) => marker.addEventListener('click', (event) => {
    event.preventDefault();
    open(marker.dataset.stop, true);
    $('summary', stopCards.find((card) => card.dataset.stopCard === marker.dataset.stop))?.focus({ preventScroll: true });
  }));
  stopCards.forEach((card) => card.addEventListener('toggle', () => {
    if (card.open) {
      stopCards.forEach((other) => { if (other !== card) other.open = false; });
      highlight(card.dataset.stopCard);
    } else if (!stopCards.some((other) => other.open)) highlight(null);
  }));
  const hash = window.location.hash.match(/^#bekat-(.+)$/);
  if (hash) open(hash[1], false);
}

// ---------- File previews ----------
for (const input of $$('input[type=file][data-preview]')) {
  const target = document.getElementById(input.dataset.preview);
  const placeholder = $(`[data-placeholder-for="${input.dataset.preview}"]`);
  const original = target?.getAttribute('src');
  const label = input.closest('label')?.querySelector('span');
  const labelText = label?.textContent;
  let objectUrl;
  input.addEventListener('change', () => {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = undefined;
    const file = input.files[0];
    const max = Number(input.dataset.max || Infinity);
    input.setCustomValidity(file && file.size > max ? `Fayl juda katta: ${(file.size / 1048576).toFixed(1)} MB. Ko‘pi bilan ${Math.round(max / 1048576)} MB.` : '');
    input.reportValidity();
    if (label) label.textContent = file ? file.name : labelText;
    if (!target) return;
    if (file) {
      objectUrl = URL.createObjectURL(file);
      target.src = objectUrl;
      target.hidden = false;
      if (placeholder) placeholder.hidden = true;
    } else {
      if (original) target.src = original; else target.removeAttribute('src');
      target.hidden = !original;
      if (placeholder) placeholder.hidden = Boolean(original);
    }
  });
}
for (const input of $$('input[type=file][data-preview-list]')) {
  const list = document.getElementById(input.dataset.previewList);
  let urls = [];
  input.addEventListener('change', () => {
    urls.forEach((url) => URL.revokeObjectURL(url));
    urls = [];
    list.replaceChildren();
    const files = Array.from(input.files);
    const tooMany = files.length > 3;
    const tooBig = files.find((file) => file.size > 5242880);
    input.setCustomValidity(tooMany ? '3 tagacha surat tanlang.' : tooBig ? `${tooBig.name}: 5 MB dan katta.` : '');
    input.reportValidity();
    files.slice(0, 3).forEach((file) => {
      const url = URL.createObjectURL(file);
      urls.push(url);
      const image = document.createElement('img');
      image.src = url;
      image.alt = file.name;
      list.append(image);
    });
  });
}

// ---------- Admin helpers ----------
const priceMode = $('[data-price-mode]');
if (priceMode) {
  const price = $('[data-price-input]');
  const update = () => {
    const request = priceMode.value === 'request';
    price.required = !request;
    price.closest('label').classList.toggle('is-muted', request);
  };
  priceMode.addEventListener('change', update);
  update();
}
for (const button of $$('[data-confirm]')) {
  button.addEventListener('click', (event) => {
    if (!window.confirm(button.dataset.confirm)) event.preventDefault();
  });
}

for (const trigger of $$('[data-copy]')) {
  const target = document.getElementById(trigger.dataset.copy);
  const label = $('span', trigger);
  if (!target || !label) continue;
  trigger.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(target.textContent.trim());
      label.textContent = trigger.dataset.copied;
      trigger.setAttribute('aria-label', trigger.dataset.copied);
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(target);
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = trigger.dataset.selected;
      trigger.setAttribute('aria-label', trigger.dataset.selected);
    }
  });
}

const formError = $('form [role=alert]') ?? $('.admin-page > [role=alert]');
if (formError) {
  formError.tabIndex = -1;
  formError.focus();
}

const adminNotice = $('[data-admin-notice]');
if (adminNotice) {
  const text = $('[data-booking-notice]', adminNotice);
  const inbox = $('[data-booking-inbox]', adminNotice);
  let latest;
  let latestGroup;
  let newBooking = false;
  let newGroup = false;
  let busy = false;
  const check = async () => {
    if (document.hidden || busy) return;
    busy = true;
    try {
      const response = await fetch('/admin/bronlar/bildirishnoma', { cache: 'no-store' });
      if (!response.ok) return;
      const counts = await response.json();
      if (latest !== undefined && counts.latest > latest) newBooking = true;
      if (latestGroup !== undefined && counts.latestGroup > latestGroup) newGroup = true;
      latest = Math.max(latest ?? 0, counts.latest);
      latestGroup = Math.max(latestGroup ?? 0, counts.latestGroup);
      const parts = [
        newBooking ? 'Yangi bron keldi!' : '',
        newGroup ? 'Yangi guruh so‘rovi keldi!' : '',
        counts.pending ? `${counts.pending} ta bron tasdiq kutmoqda.` : '',
        counts.groups ? `${counts.groups} ta yangi guruh so‘rovi.` : '',
        counts.reviews ? `${counts.reviews} ta fikr tasdiq kutmoqda.` : '',
      ].filter(Boolean);
      const message = parts.join(' ');
      if (text.textContent !== message) text.textContent = message;
      inbox.href = newGroup && !newBooking ? '/admin?bolim=guruhlar' : counts.pending || newBooking ? '/admin?bolim=bronlar'
        : counts.groups ? '/admin?bolim=guruhlar' : '/admin?bolim=fikrlar';
      adminNotice.hidden = !message;
      adminNotice.classList.toggle('is-new', newBooking || newGroup);
    } catch {
      // Keep the current notice during a temporary connection interruption.
    } finally {
      busy = false;
    }
  };
  check();
  window.setInterval(check, 12000);
  document.addEventListener('visibilitychange', check);
}
