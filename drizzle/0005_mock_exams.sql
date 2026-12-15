CREATE TABLE "mock_exams" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"level" text NOT NULL,
	"listening" integer NOT NULL,
	"reading" integer NOT NULL,
	"total" integer NOT NULL,
	"seconds" integer NOT NULL,
	"taken_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "mock_exams" ADD CONSTRAINT "mock_exams_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "mock_exams_user_level_idx" ON "mock_exams" USING btree ("user_id","level");