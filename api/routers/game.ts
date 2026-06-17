import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { games, categories, gameCategories, screenshots, reviews, users } from "../../db/schema";
import { eq, and, like, desc, asc, sql, gte, lte } from "drizzle-orm";

export const gameRouter = createRouter({
  list: publicQuery
    .input(
      z.object({
        category: z.string().optional(),
        search: z.string().optional(),
        sort: z.enum(["popular", "newest", "price_asc", "price_desc", "rating"]).default("popular"),
        priceRange: z.tuple([z.number(), z.number()]).optional(),
        featured: z.boolean().optional(),
        trending: z.boolean().optional(),
        limit: z.number().min(1).max(50).default(20),
        offset: z.number().min(0).default(0),
      })
    )
    .query(async ({ input }) => {
      const db = getDb();
      const { category, search, sort, priceRange, featured, trending, limit, offset } = input;

      let query = db.select().from(games).$dynamic();
      const conditions = [];

      if (featured !== undefined) {
        conditions.push(eq(games.featured, featured));
      }
      if (trending !== undefined) {
        conditions.push(eq(games.trending, trending));
      }
      if (search) {
        conditions.push(like(games.title, `%${search}%`));
      }
      if (priceRange) {
        conditions.push(gte(games.price, priceRange[0].toString()));
        conditions.push(lte(games.price, priceRange[1].toString()));
      }

      // Handle category filter with join
      if (category) {
        const catGames = await db
          .select({ gameId: gameCategories.gameId })
          .from(gameCategories)
          .innerJoin(categories, eq(gameCategories.categoryId, categories.id))
          .where(eq(categories.slug, category));
        
        const gameIds = catGames.map((cg) => cg.gameId);
        if (gameIds.length > 0) {
          query = query.where(and(...conditions, sql`${games.id} IN (${sql.join(gameIds)})`));
        } else {
          return { games: [], total: 0 };
        }
      } else if (conditions.length > 0) {
        query = query.where(and(...conditions));
      }

      // Sorting
      let orderBy;
      switch (sort) {
        case "newest":
          orderBy = desc(games.createdAt);
          break;
        case "price_asc":
          orderBy = asc(games.price);
          break;
        case "price_desc":
          orderBy = desc(games.price);
          break;
        case "rating":
          orderBy = desc(games.rating);
          break;
        default:
          orderBy = desc(games.rating);
      }

      const gamesList = await query.orderBy(orderBy).limit(limit).offset(offset);

      // Get total count
      const countResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(games)
        .where(conditions.length > 0 ? and(...conditions) : undefined);
      const total = countResult[0]?.count ?? 0;

      return { games: gamesList, total };
    }),

  getBySlug: publicQuery
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const game = await db.select().from(games).where(eq(games.slug, input.slug)).limit(1);
      if (!game[0]) return null;

      // Get categories
      const cats = await db
        .select({ id: categories.id, name: categories.name, slug: categories.slug })
        .from(gameCategories)
        .innerJoin(categories, eq(gameCategories.categoryId, categories.id))
        .where(eq(gameCategories.gameId, game[0].id));

      // Get screenshots
      const shots = await db
        .select()
        .from(screenshots)
        .where(eq(screenshots.gameId, game[0].id))
        .orderBy(asc(screenshots.displayOrder));

      // Get reviews with user info
      const reviewList = await db
        .select({
          id: reviews.id,
          rating: reviews.rating,
          content: reviews.content,
          helpful: reviews.helpful,
          createdAt: reviews.createdAt,
          userName: users.name,
          userAvatar: users.avatar,
        })
        .from(reviews)
        .innerJoin(users, eq(reviews.userId, users.id))
        .where(eq(reviews.gameId, game[0].id))
        .orderBy(desc(reviews.createdAt))
        .limit(10);

      return {
        ...game[0],
        categories: cats,
        screenshots: shots,
        reviews: reviewList,
      };
    }),

  create: publicQuery
    .input(
      z.object({
        title: z.string().min(1).max(255),
        description: z.string(),
        developer: z.string().min(1),
        publisher: z.string().min(1),
        price: z.number().min(0),
        discountPrice: z.number().min(0).optional(),
        coverImage: z.string().url(),
        bannerImage: z.string().url().optional(),
        categoryIds: z.array(z.number()).optional(),
        featured: z.boolean().default(false),
        trending: z.boolean().default(false),
        fileSize: z.string().optional(),
        slug: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(games).values({
        title: input.title,
        slug: input.slug,
        description: input.description,
        developer: input.developer,
        publisher: input.publisher,
        price: input.price.toString(),
        discountPrice: input.discountPrice?.toString(),
        coverImage: input.coverImage,
        bannerImage: input.bannerImage,
        featured: input.featured,
        trending: input.trending,
        fileSize: input.fileSize,
      });

      const gameId = Number(result[0].insertId);

      if (input.categoryIds && input.categoryIds.length > 0) {
        await db.insert(gameCategories).values(
          input.categoryIds.map((catId) => ({
            gameId,
            categoryId: catId,
          }))
        );
      }

      return { id: gameId, ...input };
    }),
});
