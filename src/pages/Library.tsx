import { Link } from "react-router";
import { trpc } from "@/providers/trpc";
import { useAuth } from "@/hooks/useAuth";
import { Play, Clock, Star, Package, Heart } from "lucide-react";
import { useState } from "react";
import Footer from "@/sections/Footer";

type TabType = "library" | "wishlist";

export default function Library() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>("library");

  const { data: libraryData, isLoading: libLoading } = trpc.library.list.useQuery(
    undefined,
    { enabled: !!user }
  );

  const { data: wishlistData, isLoading: wishLoading } = trpc.wishlist.list.useQuery(
    undefined,
    { enabled: !!user }
  );

  const isLoading = activeTab === "library" ? libLoading : wishLoading;
  const games = activeTab === "library" ? libraryData : wishlistData;

  return (
    <div className="min-h-screen bg-[#0D0D0D] pt-20">
      <div className="max-w-7xl mx-auto px-6 pb-20">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-['Orbitron'] text-3xl sm:text-4xl font-bold text-white mb-2">
            My {activeTab === "library" ? "Library" : "Wishlist"}
          </h1>
          <p className="text-[#A0AEC0]">
            {activeTab === "library"
              ? "Your collection of games"
              : "Games you are watching"}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setActiveTab("library")}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === "library"
                ? "bg-gradient-to-r from-[#7B2FF7] to-[#00D4FF] text-white"
                : "bg-white/5 text-[#A0AEC0] hover:bg-white/10 hover:text-white"
            }`}
          >
            <Package className="w-4 h-4" />
            Library ({libraryData?.length ?? 0})
          </button>
          <button
            onClick={() => setActiveTab("wishlist")}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === "wishlist"
                ? "bg-gradient-to-r from-[#7B2FF7] to-[#00D4FF] text-white"
                : "bg-white/5 text-[#A0AEC0] hover:bg-white/10 hover:text-white"
            }`}
          >
            <Heart className="w-4 h-4" />
            Wishlist ({wishlistData?.length ?? 0})
          </button>
        </div>

        {/* Not logged in */}
        {!user && (
          <div className="text-center py-20">
            <Package className="w-16 h-16 text-[#64748B] mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">
              Sign in to view your {activeTab}
            </h2>
            <p className="text-[#A0AEC0] mb-6">
              Create an account or sign in to manage your games
            </p>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#7B2FF7] to-[#00D4FF] text-white font-semibold rounded-full hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] transition-all"
            >
              Sign In
            </Link>
          </div>
        )}

        {/* Loading */}
        {user && isLoading && (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-2 border-[#7B2FF7] border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Empty state */}
        {user && !isLoading && games?.length === 0 && (
          <div className="text-center py-20">
            <Package className="w-16 h-16 text-[#64748B] mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">
              No games yet
            </h2>
            <p className="text-[#A0AEC0] mb-6">
              {activeTab === "library"
                ? "Start exploring and add games to your library"
                : "Browse the store and add games to your wishlist"}
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#7B2FF7] to-[#00D4FF] text-white font-semibold rounded-full hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] transition-all"
            >
              Browse Store
            </Link>
          </div>
        )}

        {/* Game Grid */}
        {user && !isLoading && games && games.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {games.map((item) => (
              <Link
                key={item.id}
                to={`/game/${item.gameSlug}`}
                className="group relative bg-[#16213E] rounded-xl overflow-hidden border border-white/5 hover:border-[#00D4FF]/30 transition-all duration-300 card-hover"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={item.gameCover}
                    alt={item.gameTitle}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent" />
                  {activeTab === "library" && (
                    <div className="absolute top-2 left-2 px-2 py-1 bg-green-500/20 border border-green-500/30 rounded text-xs font-medium text-green-400">
                      Owned
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-['Orbitron'] text-sm font-semibold text-white group-hover:text-[#00D4FF] transition-colors truncate">
                    {item.gameTitle}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-1">
                    {item.gameDeveloper}
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs text-[#A0AEC0]">
                        {item.gameRating}
                      </span>
                    </div>
                    {activeTab === "library" ? (
                      <div className="flex items-center gap-1 text-[#64748B]">
                        <Clock className="w-3.5 h-3.5" />
                        <span className="text-xs">
                          {item.playTime ?? 0}m played
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm font-bold text-[#00D4FF]">
                        ${item.gamePrice}
                      </span>
                    )}
                  </div>
                  {activeTab === "library" && (
                    <button className="w-full mt-3 py-2 bg-gradient-to-r from-[#7B2FF7] to-[#00D4FF] text-white text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <Play className="w-4 h-4" />
                      Play Now
                    </button>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
