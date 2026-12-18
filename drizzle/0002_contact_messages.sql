CREATE TABLE `contact_messages` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`topic` text NOT NULL,
	`name` text NOT NULL,
	`reply_to` text NOT NULL,
	`message` text NOT NULL,
	`language` text NOT NULL,
	`handled` integer DEFAULT false NOT NULL,
	`created_at` text NOT NULL,
	CONSTRAINT "message_topic" CHECK("contact_messages"."topic" IN ('savol', 'taklif', 'murojaat'))
);
--> statement-breakpoint
CREATE INDEX `messages_by_date` ON `contact_messages` (`created_at`);