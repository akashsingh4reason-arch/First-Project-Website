import { useParams, useNavigate } from "react-router";
import { trpc } from "@/providers/trpc";
import { useAuth } from "@/hooks/useAuth";
import {
  Star,
  Heart,
  ShoppingCart,
  Download,
  Clock,
  HardDrive,
  ArrowLeft,
  Check,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function GameDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const utils = trpc.useUtils();

  const { data: game, isLoading } = trpc.game.getBySlug.useQuery(
    { slug: slug! },
    { enabled: !!slug }
  );

  const { data: libCheck } = trpc.library.check.useQuery(
    { gameId: game?.id ?? 0 },
    { enabled: !!game?.id && !!user }
  );

  const { data: wishCheck } = trpc.wishlist.check.useQuery(
    { gameId: game?.id ?? 0 },
    { enabled: !!game?.id && !!user }
  );

  const addToLibrary = trpc.library.add.useMutation({
    onSuccess: () => {
      utils.library.list.invalidate();
      utils.library.check.invalidate();
      toast.success("Added to library!");
    },
    onError: () => {
      toast.error("Please sign in to add games");
    },
  });

  const toggleWishlist = trpc.wishlist.toggle.useMutation({
    onSuccess: (data) => {
      utils.wishlist.list.invalidate();
      utils.wishlist.check.invalidate();
      toast.success(data.added ? "Added to wishlist!" : "Removed from wishlist");
    },
    onError: () => {
      toast.error("Please sign in to use wishlist");
    },
  });

  const [activeImage, setActiveImage] = useState(0);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-[#7B2FF7] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!game) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Game not found</h1>
          <button
            onClick={() => navigate("/")}
            className="text-[#00D4FF] hover:underline"
          >
            Back to Store
          </button>
        </div>
      </div>
    );
  }

  const price = parseFloat(game.price);
  const discountPrice = game.discountPrice ? parseFloat(game.discountPrice) : null;
  const discountPercent = discountPrice
    ? Math.round(((price - discountPrice) / price) * 100)
    : null;

  const screenshots = game.screenshots?.length
    ? game.screenshots.map((s) => s.imageUrl)
    : [game.coverImage, game.bannerImage].filter(Boolean);

  return (
    <div className="min-h-screen bg-[#0D0D0D] pt-16">
      {/* Banner */}
      <div className="relative h-64 sm:h-80 lg:h-96 w-full overflow-hidden">
        <img
          src={game.bannerImage ?? game.coverImage}
          alt={game.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/40 to-transparent" />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 p-2 rounded-lg bg-black/40 backdrop-blur-sm text-white hover:bg-black/60 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-20 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column */}
          <div className="flex-1">
            {/* Game Info */}
            <div className="flex gap-6 mb-8">
              <img
                src={game.coverImage}
                alt={game.title}
                className="w-32 h-44 sm:w-40 sm:h-56 rounded-xl object-cover shadow-2xl border border-white/10 flex-shrink-0"
              />
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-3">
                  {game.categories?.map((cat) => (
                    <span
                      key={cat.id}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-[#A0AEC0] border border-white/10"
                    >
                      {cat.name}
                    </span>
                  ))}
                </div>
                <h1 className="font-['Orbitron'] text-2xl sm:text-4xl font-bold text-white mb-2">
                  {game.title}
                </h1>
                <p className="text-sm text-[#A0AEC0] mb-3">
                  {game.developer} / {game.publisher}
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm text-white font-medium">
                      {game.rating}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[#64748B]">
                    <HardDrive className="w-4 h-4" />
                    <span className="text-sm">{game.fileSize ?? "N/A"}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Screenshots */}
            {screenshots.length > 0 && (
              <div className="mb-8">
                <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 mb-3">
                  <img
                    src={screenshots[activeImage]}
                    alt="Screenshot"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {screenshots.map((shot, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        i === activeImage
                          ? "border-[#00D4FF]"
                          : "border-transparent hover:border-white/20"
                      }`}
                    >
                      <img
                        src={shot}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            <div className="bg-[#16213E]/50 rounded-xl p-6 border border-white/5 mb-8">
              <h2 className="font-['Orbitron'] text-lg font-semibold text-white mb-3">
                About This Game
              </h2>
              <p className="text-sm text-[#A0AEC0] leading-relaxed">
                {game.description}
              </p>
            </div>

            {/* Reviews */}
            {game.reviews && game.reviews.length > 0 && (
              <div className="mb-8">
                <h2 className="font-['Orbitron'] text-lg font-semibold text-white mb-4">
                  Reviews
                </h2>
                <div className="space-y-4">
                  {game.reviews.slice(0, 3).map((review) => (
                    <div
                      key={review.id}
                      className="bg-[#16213E]/50 rounded-xl p-4 border border-white/5"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        {review.userAvatar ? (
                          <img
                            src={review.userAvatar}
                            alt=""
                            className="w-8 h-8 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7B2FF7] to-[#00D4FF] flex items-center justify-center text-xs font-bold text-white">
                            {review.userName?.[0] ?? "U"}
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium text-white">
                            {review.userName ?? "Anonymous"}
                          </p>
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < review.rating
                                    ? "text-yellow-400 fill-yellow-400"
                                    : "text-[#64748B]"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-[#A0AEC0]">{review.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Purchase */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="sticky top-24 bg-[#16213E]/80 backdrop-blur-xl rounded-2xl p-6 border border-white/5">
              {/* Price */}
              <div className="mb-6">
                {discountPercent && (
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-gradient-to-r from-[#FF0080] to-[#7928CA] text-white text-xs font-bold rounded">
                      -{discountPercent}%
                    </span>
                    <span className="text-sm text-[#64748B] line-through">
                      ${price.toFixed(2)}
                    </span>
                  </div>
                )}
                <span className="text-3xl font-bold text-[#00D4FF]">
                  ${(discountPrice ?? price).toFixed(2)}
                </span>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                {libCheck?.inLibrary ? (
                  <button className="w-full py-3.5 bg-green-500/20 border border-green-500/30 text-green-400 font-semibold rounded-xl flex items-center justify-center gap-2 cursor-default">
                    <Check className="w-5 h-5" />
                    In Library
                  </button>
                ) : (
                  <button
                    onClick={() => addToLibrary.mutate({ gameId: game.id })}
                    disabled={addToLibrary.isPending}
                    className="w-full py-3.5 bg-gradient-to-r from-[#7B2FF7] to-[#00D4FF] text-white font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    {addToLibrary.isPending ? "Adding..." : "Add to Library"}
                  </button>
                )}

                <button
                  onClick={() => toggleWishlist.mutate({ gameId: game.id })}
                  disabled={toggleWishlist.isPending}
                  className={`w-full py-3 font-medium rounded-xl border transition-all flex items-center justify-center gap-2 ${
                    wishCheck?.inWishlist
                      ? "bg-red-500/10 border-red-500/30 text-red-400"
                      : "bg-white/5 border-white/10 text-[#A0AEC0] hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Heart
                    className={`w-5 h-5 ${wishCheck?.inWishlist ? "fill-red-400" : ""}`}
                  />
                  {wishCheck?.inWishlist ? "In Wishlist" : "Add to Wishlist"}
                </button>

                {libCheck?.inLibrary && (
                  <button className="w-full py-3 bg-white/5 border border-white/10 text-white font-medium rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                    <Download className="w-5 h-5" />
                    Download
                  </button>
                )}
              </div>

              {/* Details */}
              <div className="mt-6 pt-6 border-t border-white/5 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-[#64748B]">Developer</span>
                  <span className="text-white">{game.developer}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#64748B]">Publisher</span>
                  <span className="text-white">{game.publisher}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#64748B]">Size</span>
                  <span className="text-white">{game.fileSize ?? "N/A"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
