export default function SearchBar({
  searchTerm,
  setSearchTerm,
  selectedFilter,
  setSelectedFilter,
}) {
  return (
    <div className="flex flex-col gap-4 w-full mt-4">
      <div className="relative">
        <input
          type="text"
          placeholder="ابحث عن مخبز، نقطة شحن، صيدلية..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-border bg-surface text-text-main focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
        />
      </div>

      <ul className="flex flex-wrap gap-2">
        <li>
          <button
            onClick={() => setSelectedFilter("الكل")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium ${selectedFilter === "الكل" ? "bg-brand-600 text-white" : "bg-surface border border-border text-text-muted hover:bg-gray-50"}`}
          >
            الكل
          </button>
        </li>
        <li>
          <button
            onClick={() => setSelectedFilter("مياه")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium ${selectedFilter === "مياه" ? "bg-brand-600 text-white" : "bg-surface border border-border text-text-muted hover:bg-gray-50"}`}
          >
            مياه
          </button>
        </li>
        <li>
          <button
            onClick={() => setSelectedFilter("مخابز")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium ${selectedFilter === "مخابز" ? "bg-brand-600 text-white" : "bg-surface border border-border text-text-muted hover:bg-gray-50"}`}
          >
            مخابز
          </button>
        </li>
        <li>
          <button
            onClick={() => setSelectedFilter("صيدليات")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium ${selectedFilter === "صيدليات" ? "bg-brand-600 text-white" : "bg-surface border border-border text-text-muted hover:bg-gray-50"}`}
          >
            صيدليات
          </button>
        </li>
        <li>
          <button
            onClick={() => setSelectedFilter("نقاط شحن")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium ${selectedFilter === "نقاط شحن" ? "bg-brand-600 text-white" : "bg-surface border border-border text-text-muted hover:bg-gray-50"}`}
          >
            نقاط شحن
          </button>
        </li>
        <li>
          <button
            onClick={() => setSelectedFilter("انترنت")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium ${selectedFilter === "انترنت" ? "bg-brand-600 text-white" : "bg-surface border border-border text-text-muted hover:bg-gray-50"}`}
          >
            انترنت
          </button>
        </li>
      </ul>
    </div>
  );
}
