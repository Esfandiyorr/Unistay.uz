import { sql } from 'drizzle-orm';
import { check, index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const tours = sqliteTable('tours', {
  id: text().primaryKey(),
  title: text().notNull(),
  category: text().notNull(),
  location: text().notNull(),
  days: integer().notNull(),
  price: integer().notNull(),
  // person: per traveler; group: one price for the whole group; request: price agreed per group.
  price_mode: text().notNull().default('person'),
  audience: text().notNull().default(''),
  summary: text().notNull(),
  itinerary: text().notNull(),
  included: text().notNull(),
  excluded: text().notNull().default(''),
  // JSON: { transport|guide|meals|hotel|tickets: { status: 'included'|'extra'|'none', note } }
  services: text().notNull().default('{}'),
  image: text().notNull(),
  background: text().notNull().default(''),
  // The admin marks pictures made with an image generator; the site labels them «Illyustratsiya».
  illustration: integer({ mode: 'boolean' }).notNull().default(false),
  translations: text(),
  sample: integer({ mode: 'boolean' }).notNull().default(false),
  published: integer({ mode: 'boolean' }).notNull().default(true),
  featured: integer({ mode: 'boolean' }).notNull().default(false),
  sort_order: integer().notNull().default(0),
  created_at: text().notNull(),
}, (table) => [
  check('tour_category', sql`${table.category} IN ('domestic', 'international', 'guide', 'education')`),
  check('tour_days', sql`${table.days} BETWEEN 1 AND 30`),
  check('tour_price_mode', sql`${table.price_mode} IN ('person', 'group', 'request')`),
  check('tour_price', sql`${table.price} BETWEEN 0 AND 1000000000 AND (${table.price_mode} = 'request' OR ${table.price} >= 1000)`),
]);

export const departures = sqliteTable('departures', {
  id: text().primaryKey(),
  tour_id: text().notNull().references(() => tours.id),
  date: text().notNull(),
  time: text().notNull().default(''),
  meeting_point: text().notNull().default(''),
  seats: integer().notNull(),
  created_at: text().notNull(),
}, (table) => [
  check('departure_seats', sql`${table.seats} BETWEEN 1 AND 500`),
  index('departures_by_tour').on(table.tour_id, table.date),
]);

export const bookings = sqliteTable('bookings', {
  code: text().primaryKey(),
  tour_id: text().notNull().references(() => tours.id),
  tour_title: text().notNull(),
  tour_translations: text(),
  departure_id: text(),
  date: text().notNull(),
  people: integer().notNull(),
  customer: text().notNull(),
  phone: text().notNull(),
  total: integer().notNull(),
  sample: integer({ mode: 'boolean' }).notNull(),
  status: text().notNull().default('pending'),
  paid: integer({ mode: 'boolean' }).notNull().default(false),
  created_at: text().notNull(),
}, (table) => [
  check('booking_status', sql`${table.status} IN ('pending', 'confirmed', 'cancelled')`),
  check('booking_people', sql`${table.people} BETWEEN 1 AND 20`),
  index('bookings_by_date').on(table.created_at),
  index('bookings_by_departure').on(table.departure_id, table.status),
]);

export const settings = sqliteTable('site_settings', {
  key: text().primaryKey(),
  value: text().notNull(),
});

export const messages = sqliteTable('contact_messages', {
  id: integer().primaryKey({ autoIncrement: true }),
  topic: text().notNull(),
  name: text().notNull(),
  reply_to: text().notNull(),
  message: text().notNull(),
  language: text().notNull(),
  handled: integer({ mode: 'boolean' }).notNull().default(false),
  created_at: text().notNull(),
}, (table) => [
  check('message_topic', sql`${table.topic} IN ('savol', 'taklif', 'murojaat')`),
  index('messages_by_date').on(table.created_at),
]);

// Quote requests from teachers and group leaders for education and business trips.
export const groupRequests = sqliteTable('group_requests', {
  id: integer().primaryKey({ autoIncrement: true }),
  tour_id: text(),
  tour_title: text().notNull().default(''),
  organization: text().notNull(),
  leader: text().notNull(),
  phone: text().notNull(),
  email: text().notNull().default(''),
  participants: integer().notNull(),
  travel_date: text().notNull(),
  message: text().notNull().default(''),
  status: text().notNull().default('new'),
  language: text().notNull(),
  created_at: text().notNull(),
}, (table) => [
  check('group_request_status', sql`${table.status} IN ('new', 'contacted', 'closed')`),
  check('group_request_participants', sql`${table.participants} BETWEEN 1 AND 1000`),
  index('group_requests_by_date').on(table.created_at),
]);

// Traveler reviews. They appear on the tour page only after the admin approves them.
export const reviews = sqliteTable('reviews', {
  id: integer().primaryKey({ autoIncrement: true }),
  tour_id: text().notNull().references(() => tours.id),
  booking_code: text(),
  name: text().notNull(),
  text: text().notNull(),
  photos: text().notNull().default('[]'),
  photo_consent: integer({ mode: 'boolean' }).notNull().default(false),
  status: text().notNull().default('pending'),
  created_at: text().notNull(),
}, (table) => [
  check('review_status', sql`${table.status} IN ('pending', 'approved', 'hidden')`),
  index('reviews_by_tour').on(table.tour_id, table.status),
]);
