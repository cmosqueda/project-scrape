import { pgTable, uuid, varchar, text, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";

import { relations, sql } from "drizzle-orm";

// TABLES

export const users = pgTable("users", {
  userId: uuid("user_id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  email: varchar("email", { length: 255 }).notNull().unique(),
  username: varchar("username", { length: 255 }).notNull().unique(),
  displayName: varchar("display_name", { length: 255 }),
  passwordHash: text("password_hash").notNull(),
});

export const projects = pgTable("projects", {
  projectId: uuid("project_id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  targetUrl: text("target_url").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const selectors = pgTable("selectors", {
  selectorId: uuid("selector_id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  projectId: uuid("project_id")
    .references(() => projects.projectId, { onDelete: "cascade" })
    .notNull(),
  label: varchar("label", { length: 255 }).notNull(),
  cssPath: text("css_path").notNull(),
  dataType: varchar("data_type", { length: 255 }).notNull(),
});

export const scrapedData = pgTable("scraped_data", {
  datasetId: uuid("dataset_id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  projectId: uuid("project_id")
    .references(() => projects.projectId, { onDelete: "cascade" })
    .notNull(),
  rawJson: jsonb("raw_json").notNull(),
  isCleaned: boolean("is_cleaned").default(false).notNull(),
});

// --- RELATIONS (Drizzle-side mapping) ---

export const projectsRelations = relations(projects, ({ many }) => ({
  selectors: many(selectors),
  scrapedData: many(scrapedData),
}));

export const selectorsRelations = relations(selectors, ({ one }) => ({
  project: one(projects, {
    fields: [selectors.projectId],
    references: [projects.projectId],
  }),
}));

export const scrapedDataRelations = relations(scrapedData, ({ one }) => ({
  project: one(projects, {
    fields: [scrapedData.projectId],
    references: [projects.projectId],
  }),
}));
