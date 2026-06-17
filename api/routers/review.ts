import { z } from "zod";
import { createRouter, publicQuery, authedQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { reviews, users } from "../../db/schema";
import { eq, desc, sql } from "drizzle-orm";

export const reviewRouter = createRouter({
  list: publicQuery
    .input(
      z.object({
        gameId: z.number(),
        limit: z.number().default(10),
        offset: z.number().default(0),
      })
    )
    .query(async ({ input }) => {
      const db = getDb();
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
        .where(eq(reviews.gameId, input.gameId))
        .orderBy(desc(reviews.createdAt))
        .limit(input.limit)
        .offset(input.offset);

      const countResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(reviews)
        .where(eq(reviews.gameId, input.gameId));

      return { reviews: reviewList, total: countResult[0]?.count ?? 0 };
    }),

  create: authedQuery
    .input(
      z.object({
        gameId: z.number(),
        rating: z.number().min(1).max(5),
        content: z.string().min(10).max(2000),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const result = await db.insert(reviews).values({
        gameId: input.gameId,
        userId: ctx.user.id,
        rating: input.rating,
        content: input.content,
      });
      return { id: Number(result[0].insertId), ...input };
    }),
});
