// What a tour price covers. The admin sets each service per tour.
export const serviceNames = {
  transport: 'Transport',
  guide: 'Gid',
  meals: 'Ovqatlanish',
  hotel: 'Mehmonxona',
  tickets: 'Kirish chiptalari',
};
export const serviceStates = { included: 'Narxga kiradi', extra: 'Alohida to‘lanadi', none: 'Ko‘rsatilmaydi' };
export const priceModes = { person: 'Kishi boshiga', group: 'Butun guruh uchun', request: 'Narx so‘rov asosida' };
export const SERVICE_NOTE_LIMIT = 120;

export function parseServices(value) {
  let stored = {};
  try {
    stored = value ? JSON.parse(value) : {};
  } catch {
    stored = {};
  }
  return Object.fromEntries(Object.keys(serviceNames).map((key) => {
    const item = stored[key] ?? {};
    const status = Object.hasOwn(serviceStates, item.status) ? item.status : 'none';
    return [key, { status, note: String(item.note ?? '').slice(0, SERVICE_NOTE_LIMIT) }];
  }));
}

export const textLines = (value) => String(value ?? '').split('\n').map((line) => line.trim()).filter(Boolean);
