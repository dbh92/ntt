ALTER TABLE "user_stats" ADD COLUMN "tone_correct" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "user_stats" ADD COLUMN "tone_perfect_pair" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "user_stats" ADD COLUMN "dictation_correct" integer DEFAULT 0 NOT NULL;