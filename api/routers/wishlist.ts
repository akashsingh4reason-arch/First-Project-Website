import { z } from "zod";
import { createRouter, authedQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { wishlist, games } from "../../db/schema";
import { eq, and, desc } from "drizzle-orm";

export const wishlistRouter = createRouter({
  list: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    return db
      .select({
        id: wishlist.id,
        addedAt: wishlist.addedAt,
        gameId: games.id,
        gameTitle: games.title,
        gameSlug: games.slug,
        gameCover: games.coverImage,
        gamePrice: games.price,
        gameDiscountPrice: games.discountPrice,
        gameRating: games.rating,
        gameDeveloper: games.developer,
      })
      .from(wishlist)
      .innerJoin(games, eq(wishlist.gameId, games.id))
      .where(eq(wishlist.userId, ctx.user.id))
      .orderBy(desc(wishlist.addedAt));
  }),

  toggle: authedQuery
    .input(z.object({ gameId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const existing = await db
        .select()
        .from(wishlist)
        .where(and(eq(wishlist.userId, ctx.user.id), eq(wishlist.gameId, input.gameId)))
        .limit(1);

      if (existing[0]) {
        await db
          .delete(wishlist)
          .where(and(eq(wishlist.userId, ctx.user.id), eq(wishlist.gameId, input.gameId)));
        return { added: false };
      } else {
        await db.insert(wishlist).values({
          userId: ctx.user.id,
          gameId: input.gameId,
        });
        return { added: true };
      }
    }),

  check: authedQuery
    .input(z.object({ gameId: z.number() }))
    .query(async ({ input, ctx }) => {
      const db = getDb();
      const result = await db
        .select()
        .from(wishlist)
        .where(and(eq(wishlist.userId, ctx.user.id), eq(wishlist.gameId, input.gameId)))
        .limit(1);
      return { inWishlist: result.length > 0 };
    }),
});
