import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { categories, games, gameCategories } from "../../db/schema";
import { eq, asc } from "drizzle-orm";

export const categoryRouter = createRouter({
  list: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(categories).orderBy(asc(categories.displayOrder));
  }),

  getBySlug: publicQuery
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const category = await db
        .select()
        .from(categories)
        .where(eq(categories.slug, input.slug))
        .limit(1);

      if (!category[0]) return null;

      const catGames = await db
        .select({
          id: games.id,
          title: games.title,
          slug: games.slug,
          coverImage: games.coverImage,
          price: games.price,
          discountPrice: games.discountPrice,
          rating: games.rating,
          developer: games.developer,
        })
        .from(gameCategories)
        .innerJoin(games, eq(gameCategories.gameId, games.id))
        .where(eq(gameCategories.categoryId, category[0].id));

      return { ...category[0], games: catGames };
    }),
});
