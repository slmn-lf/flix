import { useEffect, useState, useTransition } from "react";
import { useSearchParams } from "react-router";
import { getPopularTVShows } from "@/services/tvService";
import { fetchSeriesHeroSlider } from "@/features/Featured/services/featuredService";
import type { TV } from "@/types/tv";
import type { HeroSliderItem } from "@/types/featured";
import CardSkeleton from "@/components/CardSkeleton";
import HeroSkeleton from "@/components/HeroSkeleton";
import MediaGrid from "@/components/MovieGrid/MovieGrid";
import Pagination from "@/components/Pagination/Pagination";
import HeroSlider from "@/features/Featured/hero/HeroSlider";
import useSEO from "@/hooks/useSEO";
import { MAX_TOTAL_PAGES } from "@/constants";

const SeriesPage = () => {
  useSEO({
    title: "Series",
    description:
      "Koleksi series dan TV show populer subtitle Indonesia. Nonton series gratis streaming update setiap hari.",
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
  const [tvShows, setTvShows] = useState<TV[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [sliderItems, setSliderItems] = useState<HeroSliderItem[]>([]);
  const [, startTransition] = useTransition();

  useEffect(() => {
    Promise.all([fetchSeriesHeroSlider(), getPopularTVShows(page)]).then(
      ([slider, res]) => {
        setSliderItems(slider);
        startTransition(() => {
          setTvShows(res.tvShows);
          setTotalPages(Math.min(res.totalPages, MAX_TOTAL_PAGES));
          setLoading(false);
        });
      },
    );
  }, [page, startTransition]);

  const handlePageChange = (newPage: number) => {
    if (newPage <= 1) {
      setSearchParams({});
    } else {
      setSearchParams({ page: String(newPage) });
    }
  };

  return (
    <div>
      {sliderItems.length === 0 ? <HeroSkeleton /> : <HeroSlider items={sliderItems} linkTo={(id) => `/series/${id}`} />}

      <div className="pb-4">
        <h1 className="text-xl font-bold text-white px-4 sm:px-4 md:px-12 lg:px-16 mb-6">
          Series
        </h1>

        {loading ? (
          <CardSkeleton count={12} />
        ) : (
          <>
            <MediaGrid
              items={tvShows.map((s) => ({
                id: s.id,
                title: s.name,
                poster_path: s.poster_path,
              }))}
              linkTo={(id) => `/series/${id}`}
            />
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default SeriesPage;
