import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
  uniqueIndex,
  pgEnum,
} from "drizzle-orm/pg-core";

export const pricingTierEnum = pgEnum("pricing_tier", [
  "free",
  "freemium",
  "paid",
]);
export const toolStatusEnum = pgEnum("tool_status", [
  "pending",
  "approved",
  "featured",
  "boosted",
]);
export const userRoleEnum = pgEnum("user_role", [
  "visitor",
  "founder",
  "admin",
]);
export const submissionTierEnum = pgEnum("submission_tier", [
  "free",
  "fast_track",
]);
export const boostTierEnum = pgEnum("boost_tier", [
  "weekly",
  "monthly",
  "sponsorship",
]);

export const tools = pgTable("tools", {
  id: text("id").primaryKey().default("gen_random_uuid()"),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull(),
  description: text("description"),
  logoUrl: text("logo_url"),
  websiteUrl: text("website_url"),
  githubUrl: text("github_url"),
  xHandle: text("x_handle"),
  category: text("category").notNull(),
  pricingTier: pricingTierEnum("pricing_tier").notNull().default("freemium"),
  status: toolStatusEnum("status").notNull().default("pending"),
  launchedAt: timestamp("launched_at").defaultNow(),
  claimedBy: text("claimed_by").references(() => users.id),
  upvoteCount: integer("upvote_count").notNull().default(0),
  viewCount: integer("view_count").notNull().default(0),
  isScraped: boolean("is_scraped").notNull().default(false),
  sourceUrl: text("source_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const upvotes = pgTable(
  "upvotes",
  {
    id: text("id").primaryKey().default("gen_random_uuid()"),
    userId: text("user_id")
      .notNull()
      .references(() => users.id),
    toolId: text("tool_id")
      .notNull()
      .references(() => tools.id),
    createdAt: timestamp("created_at").defaultNow(),
  },
  (table) => [uniqueIndex("upvotes_user_tool_idx").on(table.userId, table.toolId)]
);

export const users = pgTable("users", {
  id: text("id").primaryKey().default("gen_random_uuid()"),
  email: text("email").notNull().unique(),
  name: text("name"),
  xHandle: text("x_handle"),
  role: userRoleEnum("role").notNull().default("visitor"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const submissions = pgTable("submissions", {
  id: text("id").primaryKey().default("gen_random_uuid()"),
  toolId: text("tool_id")
    .notNull()
    .references(() => tools.id),
  tier: submissionTierEnum("tier").notNull().default("free"),
  stripePaymentId: text("stripe_payment_id"),
  status: text("status").notNull().default("pending"),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

export const boosts = pgTable("boosts", {
  id: text("id").primaryKey().default("gen_random_uuid()"),
  toolId: text("tool_id")
    .notNull()
    .references(() => tools.id),
  startsAt: timestamp("starts_at").notNull(),
  endsAt: timestamp("ends_at").notNull(),
  tier: boostTierEnum("tier").notNull(),
  stripePaymentId: text("stripe_payment_id"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: text("id").primaryKey().default("gen_random_uuid()"),
  email: text("email").notNull().unique(),
  confirmed: boolean("confirmed").notNull().default(false),
  subscribedAt: timestamp("subscribed_at").defaultNow(),
  source: text("source"),
  unsubscribedAt: timestamp("unsubscribed_at"),
});
