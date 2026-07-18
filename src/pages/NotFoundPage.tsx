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
          className="w-[600px] sm:w-[800px] opacity-80 blur-sm"
        />
      </div>

      <h1 className="relative text-7xl sm:text-9xl font-bold text-primary [-webkit-text-stroke:2px_greycom] mb-4">
        404
      </h1>
      <p className="relative text-xl sm:text-2xl text-neutral-300 mb-2">
        Halaman tidak ditemukan
      </p>
      <p className="relative text-neutral-500 mb-8 max-w-md">
        Halaman yang kamu cari mungkin telah dihapus, diganti namanya, atau
        tidak tersedia.
      </p>
      <Link
        to="/"
        className="relative inline-block bg-primary text-white px-8 py-3 rounded font-semibold hover:bg-red-700 transition-colors"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
};
export default NotFoundPage;
