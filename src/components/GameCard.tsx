import { Link } from "react-router";
import { Star, Heart } from "lucide-react";
import { useState } from "react";

interface GameCardProps {
  game: {
    id: number;
    title: string;
    slug: string;
    coverImage: string;
    price: string;
    discountPrice?: string | null;
    rating: string;
    developer: string;
  };
  variant?: "portrait" | "landscape";
}

export default function GameCard({ game, variant = "portrait" }: GameCardProps) {
  const [liked, setLiked] = useState(false);
  const price = parseFloat(game.price);
  const discountPrice = game.discountPrice ? parseFloat(game.discountPrice) : null;
  const discountPercent = discountPrice
    ? Math.round(((price - discountPrice) / price) * 100)
    : null;

  if (variant === "landscape") {
    return (
      <Link
        to={`/game/${game.slug}`}
        className="group relative flex-shrink-0 w-[280px] sm:w-[320px] rounded-xl overflow-hidden bg-[#16213E] border border-white/5 card-hover"
      >
        <div className="relative aspect-video overflow-hidden">
          <img
            src={game.coverImage}
            alt={game.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#16213E] to-transparent" />
          {discountPercent && (
            <div className="absolute top-2 left-2 bg-gradient-to-r from-[#FF0080] to-[#7928CA] text-white text-xs font-bold px-2 py-1 rounded">
              -{discountPercent}%
            </div>
          )}
        </div>
        <div className="p-3">
          <h3 className="font-['Orbitron'] text-sm font-semibold text-white truncate group-hover:text-[#00D4FF] transition-colors">
            {game.title}
          </h3>
          <p className="text-xs text-[#64748B] mt-0.5">{game.developer}</p>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
              <span className="text-xs text-[#A0AEC0]">{game.rating}</span>
            </div>
            <div className="flex items-center gap-2">
              {discountPrice && (
                <span className="text-xs text-[#64748B] line-through">${price.toFixed(2)}</span>
              )}
              <span className="text-sm font-bold text-[#00D4FF]">
                ${(discountPrice ?? price).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/game/${game.slug}`}
      className="group relative rounded-xl overflow-hidden bg-[#16213E] border border-white/5 card-hover"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={game.coverImage}
          alt={game.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent" />
        <button
          onClick={(e) => {
            e.preventDefault();
            setLiked(!liked);
          }}
          className="absolute top-2 right-2 p-1.5 rounded-full bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart
            className={`w-4 h-4 ${liked ? "text-red-400 fill-red-400" : "text-white"}`}
          />
        </button>
        {discountPercent && (
          <div className="absolute top-2 left-2 bg-gradient-to-r from-[#FF0080] to-[#7928CA] text-white text-xs font-bold px-2 py-1 rounded">
            -{discountPercent}%
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <h3 className="font-['Orbitron'] text-sm font-semibold text-white group-hover:text-[#00D4FF] transition-colors">
            {game.title}
          </h3>
          <div className="flex items-center justify-between mt-1.5">
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="text-xs text-[#A0AEC0]">{game.rating}</span>
            </div>
            <span className="text-sm font-bold text-[#00D4FF]">
              ${(discountPrice ?? price).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
