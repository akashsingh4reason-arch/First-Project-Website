import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  decimal,
  int,
  boolean,
  bigint,
  date,
  uniqueIndex,
} from "drizzle-orm/mysql-core";

// ─── Users (auth system) ───
export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ─── Categories ───
export const categories = mysqlTable("categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  description: text("description"),
  image: varchar("image", { length: 500 }),
  gameCount: int("gameCount").default(0),
  displayOrder: int("displayOrder").default(0),
});

export type Category = typeof categories.$inferSelect;

// ─── Games ───
export const games = mysqlTable("games", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description"),
  developer: varchar("developer", { length: 255 }).notNull(),
  publisher: varchar("publisher", { length: 255 }).notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull().default("0.00"),
  discountPrice: decimal("discountPrice", { precision: 10, scale: 2 }),
  releaseDate: date("releaseDate"),
  coverImage: varchar("coverImage", { length: 500 }).notNull(),
  bannerImage: varchar("bannerImage", { length: 500 }),
  rating: decimal("rating", { precision: 2, scale: 1 }).default("0.0"),
  featured: boolean("featured").default(false),
  trending: boolean("trending").default(false),
  downloadUrl: varchar("downloadUrl", { length: 500 }),
  fileSize: varchar("fileSize", { length: 50 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

export type Game = typeof games.$inferSelect;
export type InsertGame = typeof games.$inferInsert;

// ─── Game Categories (junction) ───
export const gameCategories = mysqlTable(
  "game_categories",
  {
    gameId: bigint("gameId", { mode: "number", unsigned: true })
      .notNull()
      .references(() => games.id, { onDelete: "cascade" }),
    categoryId: bigint("categoryId", { mode: "number", unsigned: true })
      .notNull()
      .references(() => categories.id, { onDelete: "cascade" }),
  },
  (table) => [
    uniqueIndex("game_cat_idx").on(table.gameId, table.categoryId),
  ]
);

// ─── Screenshots ───
export const screenshots = mysqlTable("screenshots", {
  id: serial("id").primaryKey(),
  gameId: bigint("gameId", { mode: "number", unsigned: true })
    .notNull()
    .references(() => games.id, { onDelete: "cascade" }),
  imageUrl: varchar("imageUrl", { length: 500 }).notNull(),
  caption: varchar("caption", { length: 255 }),
  displayOrder: int("displayOrder").default(0),
});

export type Screenshot = typeof screenshots.$inferSelect;

// ─── Reviews ───
export const reviews = mysqlTable("reviews", {
  id: serial("id").primaryKey(),
  gameId: bigint("gameId", { mode: "number", unsigned: true })
    .notNull()
    .references(() => games.id, { onDelete: "cascade" }),
  userId: bigint("userId", { mode: "number", unsigned: true })
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  rating: int("rating").notNull(),
  content: text("content").notNull(),
  helpful: int("helpful").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Review = typeof reviews.$inferSelect;

// ─── Library ───
export const library = mysqlTable(
  "library",
  {
    id: serial("id").primaryKey(),
    userId: bigint("userId", { mode: "number", unsigned: true })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    gameId: bigint("gameId", { mode: "number", unsigned: true })
      .notNull()
      .references(() => games.id, { onDelete: "cascade" }),
    purchasedAt: timestamp("purchasedAt").defaultNow().notNull(),
    playTime: int("playTime").default(0),
    lastPlayed: timestamp("lastPlayed"),
  },
  (table) => [
    uniqueIndex("user_game_idx").on(table.userId, table.gameId),
  ]
);

export type LibraryItem = typeof library.$inferSelect;

// ─── Wishlist ───
export const wishlist = mysqlTable(
  "wishlist",
  {
    id: serial("id").primaryKey(),
    userId: bigint("userId", { mode: "number", unsigned: true })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    gameId: bigint("gameId", { mode: "number", unsigned: true })
      .notNull()
      .references(() => games.id, { onDelete: "cascade" }),
    addedAt: timestamp("addedAt").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("user_wish_idx").on(table.userId, table.gameId),
  ]
);

export type WishlistItem = typeof wishlist.$inferSelect;
