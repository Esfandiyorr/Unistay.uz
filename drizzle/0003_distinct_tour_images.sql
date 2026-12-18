-- Give each Surxondaryo tour its own picture. Only rows still using the shared seed image are changed,
-- so photos uploaded from the admin panel are kept.
UPDATE `tours` SET `image` = '/assets/fayoztepa.webp' WHERE `id` = 'termiz-buddaviy-meros' AND `image` = '/assets/termiz.webp';--> statement-breakpoint
UPDATE `tours` SET `image` = '/assets/termiz-ziyorat.webp' WHERE `id` = 'termiz-ziyorat' AND `image` = '/assets/termiz.webp';--> statement-breakpoint
UPDATE `tours` SET `image` = '/assets/kampirtepa.webp' WHERE `id` = 'kampirtepa-qirq-qiz' AND `image` = '/assets/termiz.webp';--> statement-breakpoint
UPDATE `tours` SET `image` = '/assets/dalvarzintepa.webp' WHERE `id` = 'denov-dalvarzintepa' AND `image` = '/assets/termiz.webp';--> statement-breakpoint
UPDATE `tours` SET `image` = '/assets/darband.webp' WHERE `id` = 'darband-omonxona' AND `image` = '/assets/boysun.webp';--> statement-breakpoint
UPDATE `tours` SET `image` = '/assets/topalang.webp' WHERE `id` = 'topalang-sariosiyo' AND `image` = '/assets/sangardak.webp';
