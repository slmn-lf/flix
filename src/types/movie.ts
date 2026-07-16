import type { MediaBase, Genre, ProductionCompany, ProductionCountry, SpokenLanguage } from "./common";

export interface Movie extends MediaBase {
  title: string;
  original_title: string;
  release_date: string;
}

export interface MovieDetail extends Movie {
  genres: Genre[];
  runtime: number;
  budget: number;
  revenue: number;
  status: string;
  tagline: string;
  production_companies: ProductionCompany[];
  production_countries: ProductionCountry[];
  spoken_languages: SpokenLanguage[];
}
