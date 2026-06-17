import { Search } from "lucide-react";
import { useState } from "react";
import WarpStarfield from "@/components/effects/WarpStarfield";
import { useNavigate } from "react-router";

const quickTags = ["Action", "RPG", "Indie", "Strategy", "Free to Play"];

export default function Hero() {
  const [search, setSearch] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/?search=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <section className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden">
      <WarpStarfield />

      <div className="relative z-10 w-full max-w-2xl mx-auto px-6">
        <div className="text-center mb-8">
          <p className="text-xs font-medium uppercase tracking-[3px] text-[#64748B] mb-4">
            Discover Your Next Adventure
          </p>
          <h1 className="font-['Orbitron'] text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-4">
            Game<span className="gradient-text">Vault</span>
          </h1>
          <p className="text-lg text-[#A0AEC0] font-light">
            Thousands of games. One epic platform.
          </p>
        </div>

        <div
          className={`glass-card p-6 sm:p-10 transition-all duration-500 ${
            isFocused ? "shadow-[0_0_60px_rgba(0,212,255,0.1)]" : ""
          }`}
        >
          <form onSubmit={handleSearch}>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
              <input
                type="text"
                placeholder="Search games, genres, publishers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="w-full bg-[#0F1923] border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-[#64748B] focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all text-base"
              />
            </div>
          </form>

          <div className="flex flex-wrap gap-2 mt-5 justify-center">
            {quickTags.map((tag) => (
              <button
                key={tag}
                onClick={() => navigate(`/?category=${tag.toLowerCase().replace(/\s+/g, "-")}`)}
                className="px-4 py-1.5 text-xs font-medium rounded-full bg-white/5 text-[#A0AEC0] border border-white/10 hover:bg-white/10 hover:text-white hover:border-[#00D4FF]/30 transition-all"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-[#64748B] mt-6">
          Click and hold anywhere to engage warp speed
        </p>
      </div>
    </section>
  );
}
