const filters = Array.from(document.querySelectorAll('[data-filter]'));

if (filters.length) {
  const panels = document.querySelectorAll('[data-category-panel]');
  const categories = new Set(filters.map((filter) => filter.dataset.filter));
  const localeLinks = document.querySelectorAll('.language-nav a');
  const apply = (selected) => {
    for (const filter of filters) {
      if (filter.dataset.filter === selected) filter.setAttribute('aria-current', 'true');
      else filter.removeAttribute('aria-current');
    }
    for (const panel of panels) panel.hidden = panel.dataset.categoryPanel !== selected;
    for (const link of localeLinks) {
      const url = new URL(link.href);
      if (selected === 'domestic') url.searchParams.delete('tur');
      else url.searchParams.set('tur', selected);
      url.hash = '#turpaketlar';
      link.href = url.href;
    }
  };

  for (const filter of filters) {
    filter.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      if (filter.getAttribute('aria-current')) return;
      apply(filter.dataset.filter);
      window.history.pushState(null, '', filter.href);
    });
  }
  window.addEventListener('popstate', () => {
    const category = new URLSearchParams(window.location.search).get('tur');
    apply(categories.has(category) ? category : 'domestic');
  });
}

const bookingForm = document.querySelector('[data-booking-form]');
if (bookingForm) {
  const count = bookingForm.elements.namedItem('people');
  const total = bookingForm.querySelector('[data-total]');
  const separator = { uz: '\u00A0', en: ',', de: '.' }[document.documentElement.lang] ?? '\u00A0';
  const update = () => {
    const people = count.valueAsNumber;
    total.textContent = Number.isInteger(people) && people >= 1 && people <= 20
      ? `${String(Number(bookingForm.dataset.price) * people).replace(/\B(?=(\d{3})+(?!\d))/g, separator)} ${bookingForm.dataset.currency}`
      : '—';
  };
  count.addEventListener('input', update);
  update();
}

const photoForm = document.querySelector('[data-photo-form]');
if (photoForm) {
  const photo = photoForm.elements.namedItem('photo');
  const preview = photoForm.querySelector('[data-photo-preview]');
  const original = preview.getAttribute('src');
  const wasHidden = preview.hidden;
  let objectUrl;
  photo.addEventListener('change', () => {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    const selected = photo.files[0];
    if (selected) {
      objectUrl = URL.createObjectURL(selected);
      preview.src = objectUrl;
      preview.hidden = false;
    } else {
      preview.src = original;
      preview.hidden = wasHidden;
    }
  });
}

for (const trigger of document.querySelectorAll('[data-copy]')) {
  const target = document.getElementById(trigger.dataset.copy);
  const label = trigger.querySelector('span');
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

const formError = document.querySelector('form [role=alert]');
if (formError) {
  formError.tabIndex = -1;
  formError.focus();
}

const bookingNotice = document.querySelector('[data-booking-notice]');
if (bookingNotice) {
  const inbox = document.querySelector('[data-booking-inbox]');
  let latest;
  let hasNew = false;
  let busy = false;

  const checkBookings = async () => {
    if (document.hidden || busy) return;
    busy = true;
    try {
      const response = await fetch('/admin/bronlar/bildirishnoma', { cache: 'no-store' });
      if (!response.ok) return;
      const counts = await response.json();
      if (latest !== undefined && counts.latest > latest) hasNew = true;
      latest = Math.max(latest ?? 0, counts.latest);

      const pending = counts.pending ? `${counts.pending} ta bron tasdiq kutmoqda.` : '';
      const message = [hasNew ? 'Yangi bron keldi!' : '', pending].filter(Boolean).join(' ');
      if (bookingNotice.textContent !== message) bookingNotice.textContent = message;
      inbox.hidden = !message;
    } catch {
      // Keep the current notice during a temporary connection interruption.
    } finally {
      busy = false;
    }
  };

  checkBookings();
  window.setInterval(checkBookings, 12000);
  document.addEventListener('visibilitychange', checkBookings);
}

const editor = document.querySelector('.stop-editor');
if (editor) {
  const pick = s => editor.querySelector(s);
  const field = pick('[name=mapStops]'), stops = JSON.parse(field.value);
  const select = pick('select'), status = pick('[role=status]');
  function renderStops() {
    status.textContent = '';
    field.value = JSON.stringify(stops);
    const list = pick('ol'), box = pick('#previewMap');
    list.replaceChildren();
    stops.forEach((stop,i) => {
      const li = document.createElement('li');
      const title = typeof stop==='number' ? select.options[stop].text : stop.name;
      li.textContent = title;
      for (const [delta,icon,label] of [[-1,'↑','Yuqoriga'],[1,'↓','Pastga'],[0,'×','Olib tashlash']]) {
        const b = document.createElement('button');
        b.type='button'; b.textContent=icon;
        b.setAttribute('aria-label',label+' · '+title);
        b.disabled = i+delta<0 || i+delta>=stops.length;
        b.onclick=()=>{
          stops.splice(i,1);
          if(delta) stops.splice(i+delta,0,stop);
          renderStops();
        };
        li.append(b);
      }
      list.append(li);
    });
    box.replaceChildren();
    if (!stops.length) return;
    const frame=document.createElement('iframe');
    frame.className='tour-map-frame'; frame.title='Marshrutni oldindan ko‘rish';
    frame.src='/termiz-xaritasi?embed=1#stops='+encodeURIComponent(field.value);
    box.append(frame);
  }
  function add(stop) {
    if(stops.length>=50) return status.textContent='Eng ko‘pi 50 ta joy.';
    if(stops.some(p=>JSON.stringify(p)===JSON.stringify(stop))) return status.textContent='Joy allaqachon tanlangan.';
    stops.push(stop); renderStops();
    return true;
  }
  pick('#addStop').onclick=()=>add(Number(select.value));
  pick('#addGPS').onclick=()=>{
    const name=pick('#gpsName').value.trim();
    const coord=s=>Number(pick(s).value.trim().replace(',','.')||NaN);
    const lat=coord('#gpsLat'),lng=coord('#gpsLng');
    if(!name || /[<>]/.test(name) || !(Math.abs(lat)<=85 && Math.abs(lng)<=180)){
      status.textContent='Joy nomi va GPS koordinatalarini tekshiring.';return;
    }
    if(add({name,lat,lng})===true) editor.querySelectorAll('details input').forEach(el=>el.value='');
  };
  renderStops();
}
