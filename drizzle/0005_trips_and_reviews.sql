PRAGMA defer_foreign_keys = on;--> statement-breakpoint
CREATE TABLE `__new_tours` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`category` text NOT NULL,
	`location` text NOT NULL,
	`days` integer NOT NULL,
	`price` integer NOT NULL,
	`price_mode` text DEFAULT 'person' NOT NULL,
	`audience` text DEFAULT '' NOT NULL,
	`summary` text NOT NULL,
	`itinerary` text NOT NULL,
	`included` text NOT NULL,
	`excluded` text DEFAULT '' NOT NULL,
	`services` text DEFAULT '{}' NOT NULL,
	`image` text NOT NULL,
	`background` text DEFAULT '' NOT NULL,
	`illustration` integer DEFAULT false NOT NULL,
	`translations` text,
	`sample` integer DEFAULT false NOT NULL,
	`published` integer DEFAULT true NOT NULL,
	`featured` integer DEFAULT false NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` text NOT NULL,
	CONSTRAINT "tour_category" CHECK("category" IN ('domestic', 'international', 'guide', 'education')),
	CONSTRAINT "tour_days" CHECK("days" BETWEEN 1 AND 30),
	CONSTRAINT "tour_price_mode" CHECK("price_mode" IN ('person', 'group', 'request')),
	CONSTRAINT "tour_price" CHECK("price" BETWEEN 0 AND 1000000000 AND ("price_mode" = 'request' OR "price" >= 1000))
);--> statement-breakpoint
INSERT INTO `__new_tours`("id", "title", "category", "location", "days", "price", "summary", "itinerary", "included", "image", "translations", "sample", "published", "sort_order", "created_at") SELECT "id", "title", "category", "location", "days", "price", "summary", "itinerary", "included", "image", "translations", "sample", "published", "sort_order", "created_at" FROM `tours`;--> statement-breakpoint
DROP TABLE `tours`;--> statement-breakpoint
ALTER TABLE `__new_tours` RENAME TO `tours`;--> statement-breakpoint
CREATE TABLE `departures` (
	`id` text PRIMARY KEY NOT NULL,
	`tour_id` text NOT NULL,
	`date` text NOT NULL,
	`time` text DEFAULT '' NOT NULL,
	`meeting_point` text DEFAULT '' NOT NULL,
	`seats` integer NOT NULL,
	`created_at` text NOT NULL,
	FOREIGN KEY (`tour_id`) REFERENCES `tours`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "departure_seats" CHECK("departures"."seats" BETWEEN 1 AND 500)
);--> statement-breakpoint
CREATE INDEX `departures_by_tour` ON `departures` (`tour_id`,`date`);--> statement-breakpoint
CREATE TABLE `group_requests` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`tour_id` text,
	`tour_title` text DEFAULT '' NOT NULL,
	`organization` text NOT NULL,
	`leader` text NOT NULL,
	`phone` text NOT NULL,
	`email` text DEFAULT '' NOT NULL,
	`participants` integer NOT NULL,
	`travel_date` text NOT NULL,
	`message` text DEFAULT '' NOT NULL,
	`status` text DEFAULT 'new' NOT NULL,
	`language` text NOT NULL,
	`created_at` text NOT NULL,
	CONSTRAINT "group_request_status" CHECK("group_requests"."status" IN ('new', 'contacted', 'closed')),
	CONSTRAINT "group_request_participants" CHECK("group_requests"."participants" BETWEEN 1 AND 1000)
);--> statement-breakpoint
CREATE INDEX `group_requests_by_date` ON `group_requests` (`created_at`);--> statement-breakpoint
CREATE TABLE `reviews` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`tour_id` text NOT NULL,
	`booking_code` text,
	`name` text NOT NULL,
	`text` text NOT NULL,
	`photos` text DEFAULT '[]' NOT NULL,
	`photo_consent` integer DEFAULT false NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`created_at` text NOT NULL,
	FOREIGN KEY (`tour_id`) REFERENCES `tours`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "review_status" CHECK("reviews"."status" IN ('pending', 'approved', 'hidden'))
);--> statement-breakpoint
CREATE INDEX `reviews_by_tour` ON `reviews` (`tour_id`,`status`);--> statement-breakpoint
ALTER TABLE `bookings` ADD `departure_id` text;--> statement-breakpoint
CREATE INDEX `bookings_by_departure` ON `bookings` (`departure_id`,`status`);--> statement-breakpoint
-- The old seed illustrations are no longer shipped. Their slots stay empty until the admin uploads photos.
UPDATE `tours` SET `image` = '' WHERE `image` LIKE '/assets/%';--> statement-breakpoint
UPDATE `tours` SET `featured` = 1 WHERE `id` IN ('termiz-6-yonalish', 'boysun', 'istanbul', 'tbilisi') AND `sample` = 1;--> statement-breakpoint
PRAGMA defer_foreign_keys = off;
