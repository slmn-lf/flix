import useSEO from "@/hooks/useSEO";

const NotFoundPage = () => {
  useSEO({ title: "Halaman Tidak Ditemukan", description: "Halaman yang kamu cari tidak ditemukan." });
  return (
    <div className="pt-16">
      <h1 className="text-3xl font-bold text-amber-50">404 - Page Not Found</h1>
    </div>
  );
};
export default NotFoundPage;
