ALTER TABLE "user_stats" ADD COLUMN "remind_email" boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE "user_stats" ADD COLUMN "last_reminded_on" date;