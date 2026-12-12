export default function SearchBar({
  searchTerm,
  setSearchTerm,
  selectedFilter,
  setSelectedFilter,
}) {
  const filters = ["الكل", "مياه", "نقطة شحن", "مخابز", "صيدليات", "إنترنت"];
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
        {filters.map((filter) => (
          <li key={filter}>
            <button
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                selectedFilter === filter
                  ? "bg-brand-600 text-white"
                  : "bg-surface border border-border text-text-muted hover:bg-gray-50"
              }`}
            >
              {filter}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
