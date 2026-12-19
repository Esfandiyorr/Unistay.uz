// How a tour price is counted. The admin chooses one per tour.
export const priceModes = { person: 'Kishi boshiga', group: 'Butun guruh uchun', request: 'Narx so‘rov asosida' };

export const textLines = (value) => String(value ?? '').split('\n').map((line) => line.trim()).filter(Boolean);
