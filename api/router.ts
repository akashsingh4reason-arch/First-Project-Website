import { authRouter } from "./auth-router";
import { createRouter, publicQuery } from "./middleware";
import { gameRouter } from "./routers/game";
import { categoryRouter } from "./routers/category";
import { reviewRouter } from "./routers/review";
import { libraryRouter } from "./routers/library";
import { wishlistRouter } from "./routers/wishlist";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  game: gameRouter,
  category: categoryRouter,
  review: reviewRouter,
  library: libraryRouter,
  wishlist: wishlistRouter,
});

export type AppRouter = typeof appRouter;
