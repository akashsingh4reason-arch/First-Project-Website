import { Link } from "react-router";
import { trpc } from "@/providers/trpc";
import { Zap, Gift } from "lucide-react";

export default function SpecialOffers() {
  const { data } = trpc.game.list.useQuery({ featured: true, limit: 4 });
  const featuredGames = data?.games.filter((g) => g.discountPrice) ?? [];

  if (featuredGames.length < 2) return null;

  return (
    <section className="py-20 bg-[#1A1A2E]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-6 bg-gradient-to-b from-[#FF0080] to-[#00D4FF] rounded" />
            <span className="text-xs font-medium uppercase tracking-[2px] text-[#64748B]">
              Deals
            </span>
          </div>
          <h2 className="font-['Orbitron'] text-3xl sm:text-4xl font-bold text-white">
            Special Offers
          </h2>
        </div>

        {/* Promo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredGames.slice(0, 2).map((game) => {
            const price = parseFloat(game.price);
            const discountPrice = game.discountPrice
              ? parseFloat(game.discountPrice)
              : price;
            const discountPercent = Math.round(
              ((price - discountPrice) / price) * 100
            );

            return (
              <Link
                key={game.id}
                to={`/game/${game.slug}`}
                className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden border border-white/5 hover:border-[#00D4FF]/30 transition-all duration-300"
              >
                <img
                  src={game.coverImage}
                  alt={game.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/95 via-[#0D0D0D]/70 to-transparent" />

                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#FF0080]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FF0080]">
                      Weekend Deal
                    </span>
                  </div>

                  <div>
                    <h3 className="font-['Orbitron'] text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-[#00D4FF] transition-colors">
                      {game.title}
                    </h3>
                    <div className="flex items-center gap-3">
                      <span className="text-3xl sm:text-4xl font-extrabold text-[#FF0080]">
                        -{discountPercent}%
                      </span>
                      <div>
                        <span className="text-sm text-[#64748B] line-through block">
                          ${price.toFixed(2)}
                        </span>
                        <span className="text-xl font-bold text-[#00D4FF]">
                          ${discountPrice.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <button className="mt-4 px-6 py-2.5 bg-gradient-to-r from-[#7B2FF7] to-[#00D4FF] text-white text-sm font-semibold rounded-full hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all">
                      Get It Now
                    </button>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
