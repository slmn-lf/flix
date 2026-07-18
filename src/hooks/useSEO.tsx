import { Helmet } from "react-helmet-async";

const SITE_NAME = "Flix";
const BASE_URL = "https://flix-chillbro.vercel.app";
const DEFAULT_DESC = "Nonton film dan series subtitle Indonesia gratis. Streaming movie dan TV show terbaru update setiap hari.";

interface SEOProps {
  title: string;
  description?: string;
  image?: string;
  url?: string;
  type?: string;
}

export default function useSEO({ title, description = DEFAULT_DESC, image, url, type = "website" }: SEOProps) {
  const fullTitle = title === SITE_NAME ? SITE_NAME : `${title} - ${SITE_NAME}`;
  const ogImage = image || "/pwa-icon-512.svg";
  const ogUrl = url || BASE_URL;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={ogUrl} />
      <meta property="og:type" content={type} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
