import SearchBar from "./SearchBar";

export default function Hero({
  searchTerm,
  setSearchTerm,
  selectedFilter,
  setSelectedFilter,
}) {
  return (
    <div className="flex flex-col gap-2 py-6">
      <h2 className="text-2xl font-bold text-text-main">
        حالة المرافق والخدمات الحيوية
      </h2>
      <p className="text-text-muted text-sm max-w-2xl leading-relaxed">
        تحديثات تشاركية ومباشرة من سكان الحي للتأكد من توفر الخدمات الأساسية قبل
        التوجه لها.
      </p>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedFilter={selectedFilter}
        setSelectedFilter={setSelectedFilter}
      />
    </div>
  );
}
