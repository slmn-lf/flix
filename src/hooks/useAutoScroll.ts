import { useEffect, useRef, useState } from "react";

export function useAutoScroll(itemCount: number) {
  const recScrollRef = useRef<HTMLDivElement>(null);
  const [recPaused, setRecPaused] = useState(false);

  useEffect(() => {
    const el = recScrollRef.current;
    if (!el || itemCount === 0) return;

    const interval = setInterval(() => {
      if (recPaused || !el) return;
      if (el.children.length === 0) return;

      const cardWidth = el.children[0]!.clientWidth;
      const gap = 12;
      const step = cardWidth + gap;
      const maxScroll = el.scrollWidth - el.clientWidth;

      if (el.scrollLeft >= maxScroll - step) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollTo({ left: el.scrollLeft + step, behavior: "smooth" });
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [itemCount, recPaused]);

  const recHandlers = {
    onMouseEnter: () => setRecPaused(true),
    onMouseLeave: () => setRecPaused(false),
  };

  return { recScrollRef, recHandlers };
}
