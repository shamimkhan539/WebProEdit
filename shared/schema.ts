import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  duration: real("duration").notNull().default(0),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const clips = pgTable("clips", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
  fileName: text("file_name").notNull(),
  filePath: text("file_path").notNull(),
  trackIndex: integer("track_index").notNull().default(0),
  startTime: real("start_time").notNull().default(0),
  duration: real("duration").notNull(),
  trimStart: real("trim_start").notNull().default(0),
  trimEnd: real("trim_end").notNull().default(0),
  position: real("position").notNull().default(0),
});

export const textOverlays = pgTable("text_overlays", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
  text: text("text").notNull(),
  startTime: real("start_time").notNull(),
  duration: real("duration").notNull().default(3),
  position: jsonb("position").notNull().default({ x: 50, y: 50 }),
  style: jsonb("style").notNull().default({ fontSize: 32, color: "#ffffff", fontFamily: "Inter" }),
});

export const transitions = pgTable("transitions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
  type: text("type").notNull(),
  position: real("position").notNull(),
  duration: real("duration").notNull().default(1),
  fromClipId: varchar("from_clip_id"),
  toClipId: varchar("to_clip_id"),
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
});

export const insertClipSchema = createInsertSchema(clips).omit({
  id: true,
});

export const insertTextOverlaySchema = createInsertSchema(textOverlays).omit({
  id: true,
});

export const insertTransitionSchema = createInsertSchema(transitions).omit({
  id: true,
});

export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projects.$inferSelect;

export type InsertClip = z.infer<typeof insertClipSchema>;
export type Clip = typeof clips.$inferSelect;

export type InsertTextOverlay = z.infer<typeof insertTextOverlaySchema>;
export type TextOverlay = typeof textOverlays.$inferSelect;

export type InsertTransition = z.infer<typeof insertTransitionSchema>;
export type Transition = typeof transitions.$inferSelect;
