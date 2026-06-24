import { pgTable, serial, text, integer } from "drizzle-orm/pg-core";

export const lessonsTable = pgTable("lessons", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  bunnyVideoId: text("bunny_video_id"),
  orderIndex: integer("order_index").notNull(),
});

export type Lesson = typeof lessonsTable.$inferSelect;
