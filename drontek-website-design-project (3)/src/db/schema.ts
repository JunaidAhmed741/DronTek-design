import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

/** Contact, visitor-registration and exhibitor/stand enquiries. */
export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  kind: text("kind").notNull().default("contact"), // contact | visitor | exhibitor | press
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  country: text("country"),
  phone: text("phone"),
  topic: text("topic"),
  standSize: integer("stand_size"),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
