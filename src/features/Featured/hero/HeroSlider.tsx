import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import { getBackdropUrl } from "@/utils/image";
import HeroGradient from "./HeroGradient";
import type { HeroSliderItem } from "@/types/featured";

const DOT_FILL_KEYFRAMES = `
  @keyframes dot-fill {
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
  }
`;

interface HeroSliderProps {
  items: HeroSliderItem[];
  linkTo: (id: number) => string;
}

export default function HeroSlider({ items, linkTo }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [tick, setTick] = useState(0);
  const navigate = useNavigate();

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
    setTick((prev) => prev + 1);
  }, [items.length]);

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [items.length, next]);

  if (!items.length) return null;

  const current = items[currentIndex];

  return (
    <section className="relative w-full overflow-hidden bg-black aspect-video md:h-[85vh]">
      <style>{DOT_FILL_KEYFRAMES}</style>

      {items.map((item, index) => (
        <img
          key={item.id}
          src={getBackdropUrl(item.backdrop_path, "original")}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <HeroGradient />

      <div className="absolute inset-0 z-10 flex h-full items-end">
        <div className="max-w-xl px-4 sm:px-8 md:px-12 pb-16 md:pb-24 text-white">
          <h1 className="mb-2 md:mb-4 text-xl md:text-5xl font-bold">
            {current.title}
          </h1>
          <p className="hidden md:block mb-6 text-sm leading-relaxed text-white/90">
            {current.overview}
          </p>
          <div className="flex gap-2 md:gap-3">
            <button
              onClick={() => navigate(linkTo(current.id))}
              className="rounded bg-white px-4 py-1.5 md:px-6 md:py-2 text-xs md:text-base text-black font-semibold hover:bg-white/80 transition"
            >
              Play
            </button>
            <button
              onClick={() => navigate(linkTo(current.id))}
              className="rounded bg-white/30 px-4 py-1.5 md:px-6 md:py-2 text-xs md:text-base font-semibold hover:bg-white/40 transition hidden md:inline-block"
            >
              More Info
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {items.map((_, index) => (
          <button
            key={index === currentIndex ? `dot-active-${tick}` : `dot-${index}`}
            onClick={() => {
              setCurrentIndex(index);
              setTick((prev) => prev + 1);
            }}
            className={`relative rounded-full transition-all duration-300 ${
              index === currentIndex ? "h-2 w-8" : "h-2 w-2"
            }`}
          >
            {index === currentIndex ? (
              <>
                <div className="absolute inset-0 rounded-full bg-white/20" />
                <div
                  className="absolute inset-0 rounded-full bg-red-600 origin-left"
                  style={{ animation: "dot-fill 6s ease" }}
                />
              </>
            ) : (
              <div className="absolute inset-0 rounded-full bg-white/40 hover:bg-white/60" />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
