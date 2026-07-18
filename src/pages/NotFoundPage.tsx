import { Link } from "react-router";
import useSEO from "@/hooks/useSEO";

const NotFoundPage = () => {
  useSEO({
    title: "Halaman Tidak Ditemukan",
    description: "Halaman yang kamu cari tidak ditemukan.",
  });
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 text-center overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <img
          src="/flix.svg"
          alt=""
          className="w-[300px] sm:w-[500px] md:w-[800px] opacity-80 blur-sm"
        />
      </div>

      <h1 className="relative text-5xl sm:text-7xl md:text-9xl font-bold text-primary [-webkit-text-stroke:2px_grey] mb-2 sm:mb-4">
        404
      </h1>
      <p className="relative text-lg sm:text-xl md:text-2xl text-neutral-300 mb-1 sm:mb-2">
        Halaman tidak ditemukan
      </p>
      <p className="relative text-sm sm:text-base text-neutral-500 mb-6 sm:mb-8 max-w-xs sm:max-w-md px-2">
        Halaman yang kamu cari mungkin telah dihapus, diganti namanya, atau
        tidak tersedia.
      </p>
      <Link
        to="/"
        className="relative inline-block bg-primary text-white px-6 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-base rounded font-semibold hover:bg-red-700 transition-colors"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
};
export default NotFoundPage;
