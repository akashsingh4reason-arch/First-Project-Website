import { z } from "zod";
import { createRouter, authedQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { library, games } from "../../db/schema";
import { eq, and, desc } from "drizzle-orm";

export const libraryRouter = createRouter({
  list: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    return db
      .select({
        id: library.id,
        purchasedAt: library.purchasedAt,
        playTime: library.playTime,
        lastPlayed: library.lastPlayed,
        gameId: games.id,
        gameTitle: games.title,
        gameSlug: games.slug,
        gameCover: games.coverImage,
        gamePrice: games.price,
        gameRating: games.rating,
        gameDeveloper: games.developer,
      })
      .from(library)
      .innerJoin(games, eq(library.gameId, games.id))
      .where(eq(library.userId, ctx.user.id))
      .orderBy(desc(library.purchasedAt));
  }),

  add: authedQuery
    .input(z.object({ gameId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      await db.insert(library).values({
        userId: ctx.user.id,
        gameId: input.gameId,
      });
      return { success: true };
    }),

  remove: authedQuery
    .input(z.object({ gameId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      await db
        .delete(library)
        .where(and(eq(library.userId, ctx.user.id), eq(library.gameId, input.gameId)));
      return { success: true };
    }),

  check: authedQuery
    .input(z.object({ gameId: z.number() }))
    .query(async ({ input, ctx }) => {
      const db = getDb();
      const result = await db
        .select()
        .from(library)
        .where(and(eq(library.userId, ctx.user.id), eq(library.gameId, input.gameId)))
        .limit(1);
      return { inLibrary: result.length > 0 };
    }),
});
