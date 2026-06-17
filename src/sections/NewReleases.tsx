import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { trpc } from "@/providers/trpc";
import GameCard from "@/components/GameCard";

export default function NewReleases() {
  const { data } = trpc.game.list.useQuery({ sort: "newest", limit: 12 });
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = dir === "left" ? -340 : 340;
    scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section className="py-20 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-6 bg-gradient-to-b from-[#FF0080] to-[#7928CA] rounded" />
              <span className="text-xs font-medium uppercase tracking-[2px] text-[#64748B]">
                New Releases
              </span>
            </div>
            <h2 className="font-['Orbitron'] text-3xl sm:text-4xl font-bold text-white">
              Fresh Drops
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-[#A0AEC0] hover:text-white hover:bg-white/10 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-[#A0AEC0] hover:text-white hover:bg-white/10 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {data?.games.map((game) => (
            <GameCard key={game.id} game={game} variant="landscape" />
          ))}
        </div>
      </div>
    </section>
  );
}
