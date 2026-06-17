import { Link } from "react-router";
import { trpc } from "@/providers/trpc";

export default function Categories() {
  const { data: categories } = trpc.category.list.useQuery();

  return (
    <section className="py-20 bg-[#1A1A2E]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-6 bg-gradient-to-b from-[#7B2FF7] to-[#00D4FF] rounded" />
            <span className="text-xs font-medium uppercase tracking-[2px] text-[#64748B]">
              Browse
            </span>
          </div>
          <h2 className="font-['Orbitron'] text-3xl sm:text-4xl font-bold text-white">
            Game Categories
          </h2>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories?.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="group relative h-48 rounded-2xl overflow-hidden border border-white/5 hover:border-[#00D4FF]/30 transition-all duration-300"
            >
              {cat.image && (
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/90 via-[#0D0D0D]/50 to-transparent group-hover:from-[#0D0D0D]/70 transition-all duration-300" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <h3 className="font-['Orbitron'] text-2xl font-bold text-white group-hover:text-[#00D4FF] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-[#64748B] mt-2 uppercase tracking-wider">
                  {cat.gameCount ?? 0} games
                </p>
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[inset_0_0_40px_rgba(0,212,255,0.1)]" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
