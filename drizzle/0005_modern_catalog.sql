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
-- The old seed illustrations are no longer shipped. Their slots stay empty until the admin uploads photos.
UPDATE `tours` SET `image` = '' WHERE `image` LIKE '/assets/%';--> statement-breakpoint
UPDATE `tours` SET `featured` = 1 WHERE `id` IN ('termiz-6-yonalish', 'boysun', 'istanbul', 'tbilisi') AND `sample` = 1;--> statement-breakpoint
PRAGMA defer_foreign_keys = off;
