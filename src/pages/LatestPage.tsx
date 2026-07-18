import useSEO from "@/hooks/useSEO";

const LatestPage = () => {
  useSEO({ title: "Terbaru", description: "Film dan series terbaru update hari ini. Nonton streaming gratis subtitle Indonesia." });
  return (
    <div className="pt-16">
      <h1 className="text-3xl font-bold text-amber-50">Latest Page</h1>
    </div>
  );
};
export default LatestPage;
