import useSEO from "@/hooks/useSEO";

const ListPage = () => {
  useSEO({ title: "Daftar Tontonan", description: "Daftar tontonan film dan series favorit kamu." });
  return (
    <div className="pt-16">
      <h1 className="text-3xl font-bold text-amber-50">List Page</h1>
    </div>
  );
};
export default ListPage;
