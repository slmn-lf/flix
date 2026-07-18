import { Link } from "react-router";
import { getPosterUrl } from "@/utils/image";
import type { RefObject } from "react";

interface RecommendationItem {
  id: number;
  title: string;
  poster_path: string | null;
}

interface RecommendationsRowProps {
  items: RecommendationItem[];
  linkTo: (id: number) => string;
  scrollRef: RefObject<HTMLDivElement | null>;
  scrollHandlers: { onMouseEnter: () => void; onMouseLeave: () => void };
}

export default function RecommendationsRow({
  items,
  linkTo,
  scrollRef,
  scrollHandlers,
}: RecommendationsRowProps) {
  if (items.length === 0) return null;

  return (
    <div className="mb-10">
      <h2 className="text-2xl font-semibold mb-4">You May Also Like</h2>
      <div
        ref={scrollRef}
        onMouseEnter={scrollHandlers.onMouseEnter}
        onMouseLeave={scrollHandlers.onMouseLeave}
        className="flex overflow-x-auto gap-3 pb-2 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.slice(0, 12).map((rec) => (
          <Link
            key={rec.id}
            to={linkTo(rec.id)}
            className="snap-start shrink-0 w-36 group rounded-lg overflow-hidden bg-gray-900 hover:ring-2 hover:ring-white transition"
          >
            <div className="aspect-[2/3] bg-gray-800">
              <img
                src={getPosterUrl(rec.poster_path, "small")}
                alt={rec.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-2">
              <p className="text-sm font-medium truncate group-hover:text-white transition">
                {rec.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
