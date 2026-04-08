import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const inscriptionsTable = pgTable("inscriptions", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  goal: text("goal").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertInscriptionSchema = createInsertSchema(inscriptionsTable).omit({ id: true, createdAt: true });
export type InsertInscription = z.infer<typeof insertInscriptionSchema>;
export type Inscription = typeof inscriptionsTable.$inferSelect;
