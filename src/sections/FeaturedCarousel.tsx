import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { trpc } from "@/providers/trpc";

export default function FeaturedCarousel() {
  const { data } = trpc.game.list.useQuery({ trending: true, limit: 8 });
  const games = data?.games ?? [];

  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ startX: 0, startRotation: 0 });
  const autoRotateRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const cellCount = Math.min(games.length, 8);
  const radius = 320;
  const angleStep = cellCount > 0 ? 360 / cellCount : 0;

  // Auto-rotation
  useEffect(() => {
    if (isDragging || cellCount === 0) return;
    const interval = setInterval(() => {
      setRotation((prev) => prev + 0.15);
    }, 50);
    return () => clearInterval(interval);
  }, [isDragging, cellCount]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true);
    dragRef.current = { startX: e.clientX, startRotation: rotation };
  }, [rotation]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    const delta = e.clientX - dragRef.current.startX;
    setRotation(dragRef.current.startRotation + delta * 0.3);
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const rotateBy = (deg: number) => {
    setRotation((prev) => prev + deg);
  };

  if (games.length === 0) {
    return (
      <section className="py-20 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="h-[500px] flex items-center justify-center">
            <div className="w-12 h-12 border-2 border-[#7B2FF7] border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-[#0D0D0D] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-6 bg-gradient-to-b from-[#7B2FF7] to-[#00D4FF] rounded" />
              <span className="text-xs font-medium uppercase tracking-[2px] text-[#64748B]">
                Featured
              </span>
            </div>
            <h2 className="font-['Orbitron'] text-3xl sm:text-4xl font-bold text-white">
              Trending Now
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => rotateBy(45)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-[#A0AEC0] hover:text-white hover:bg-white/10 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => rotateBy(-45)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-[#A0AEC0] hover:text-white hover:bg-white/10 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* 3D Carousel */}
      <div
        ref={containerRef}
        className="relative h-[500px] cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            perspective: "1000px",
            width: "250px",
            height: "350px",
          }}
        >
          <div
            style={{
              transformStyle: "preserve-3d",
              width: "100%",
              height: "100%",
              transform: `translateZ(-${radius}px) rotateY(${rotation}deg)`,
              transition: isDragging ? "none" : "transform 0.1s ease-out",
            }}
          >
            {games.slice(0, cellCount).map((game, i) => {
              const angle = i * angleStep;
              return (
                <div
                  key={game.id}
                  style={{
                    position: "absolute",
                    width: "250px",
                    height: "350px",
                    left: 0,
                    top: 0,
                    transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  <Link
                    to={`/game/${game.slug}`}
                    className="block w-full h-full rounded-xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.5)] group"
                  >
                    <img
                      src={game.coverImage}
                      alt={game.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      draggable={false}
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                      <h3 className="font-['Orbitron'] text-sm font-semibold text-white">
                        {game.title}
                      </h3>
                      <p className="text-[#00D4FF] font-bold text-sm mt-1">
                        ${game.discountPrice ?? game.price}
                      </p>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reflection */}
        <div
          className="absolute left-1/2 top-[calc(50%+370px)] -translate-x-1/2 pointer-events-none opacity-20"
          style={{
            perspective: "1000px",
            width: "250px",
            height: "350px",
            filter: "blur(3px)",
          }}
        >
          <div
            style={{
              transformStyle: "preserve-3d",
              width: "100%",
              height: "100%",
              transform: `translateZ(-${radius}px) rotateY(${rotation}deg) scaleY(-1)`,
              transition: isDragging ? "none" : "transform 0.1s ease-out",
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.4), transparent)",
              WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.4), transparent)",
            }}
          >
            {games.slice(0, cellCount).map((game, i) => {
              const angle = i * angleStep;
              return (
                <div
                  key={`refl-${game.id}`}
                  style={{
                    position: "absolute",
                    width: "250px",
                    height: "350px",
                    left: 0,
                    top: 0,
                    transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  <img
                    src={game.coverImage}
                    alt=""
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
