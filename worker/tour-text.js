export const tourTextLimits = { title: 100, location: 100, summary: 240, itinerary: 2500, included: 1000 };

function storedTranslations(value) {
  try {
    return value ? JSON.parse(value) : {};
  } catch {
    return {};
  }
}

export function translatedTourFields(tour, language) {
  if (!tour || language === 'uz') return {};
  const stored = storedTranslations(tour.translations)[language];
  return Object.fromEntries(Object.keys(tourTextLimits).map((field) => [field, stored?.[field] || '']));
}

export function localizeTour(tour, language) {
  const nonempty = Object.entries(translatedTourFields(tour, language)).filter(([, value]) => value);
  return { ...tour, ...Object.fromEntries(nonempty) };
}

export function bookingTitle(booking, language) {
  if (language === 'uz') return booking.tour_title;
  return storedTranslations(booking.tour_translations)[language] || booking.tour_title;
}
