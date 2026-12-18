PRAGMA defer_foreign_keys = on;--> statement-breakpoint
CREATE TABLE `__new_tours` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`category` text NOT NULL,
	`location` text NOT NULL,
	`days` integer NOT NULL,
	`price` integer NOT NULL,
	`summary` text NOT NULL,
	`itinerary` text NOT NULL,
	`included` text NOT NULL,
	`image` text NOT NULL,
	`background` text DEFAULT '' NOT NULL,
	`translations` text,
	`sample` integer DEFAULT false NOT NULL,
	`published` integer DEFAULT true NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` text NOT NULL,
	CONSTRAINT "tour_category" CHECK("category" IN ('domestic', 'international', 'guide', 'education')),
	CONSTRAINT "tour_days" CHECK("days" BETWEEN 1 AND 30),
	CONSTRAINT "tour_price" CHECK("price" BETWEEN 1000 AND 1000000000)
);
--> statement-breakpoint
INSERT INTO `__new_tours`("id", "title", "category", "location", "days", "price", "summary", "itinerary", "included", "image", "background", "translations", "sample", "published", "sort_order", "created_at") SELECT "id", "title", "category", "location", "days", "price", "summary", "itinerary", "included", "image", '', "translations", "sample", "published", "sort_order", "created_at" FROM `tours`;--> statement-breakpoint
DROP TABLE `tours`;--> statement-breakpoint
ALTER TABLE `__new_tours` RENAME TO `tours`;--> statement-breakpoint
DELETE FROM `tours` WHERE `sample` = 1 AND `id` NOT IN (SELECT `tour_id` FROM `bookings`);--> statement-breakpoint
UPDATE `tours` SET `published` = 0, `image` = '' WHERE `sample` = 1;--> statement-breakpoint
PRAGMA defer_foreign_keys = off;
