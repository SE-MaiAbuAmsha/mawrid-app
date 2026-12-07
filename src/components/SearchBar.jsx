export default function SearchBar() {
  return (
    <div className="flex flex-col gap-4 w-full mt-4">
      {/* مربع البحث */}
      <div className="relative">
        <input
          type="text"
          placeholder="ابحث عن مخبز، نقطة شحن، صيدلية..."
          className="w-full px-4 py-3 rounded-xl border border-border bg-surface text-text-main focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
        />
      </div>

      {/* أزرار الفلترة (Chips) */}
      <ul className="flex flex-wrap gap-2">
        <li>
          <button className="px-4 py-1.5 rounded-full bg-brand-600 text-white text-sm font-medium">
            الكل
          </button>
        </li>
        <li>
          <button className="px-4 py-1.5 rounded-full bg-surface border border-border text-text-muted text-sm font-medium hover:bg-gray-50">
            مياه
          </button>
        </li>
        <li>
          <button className="px-4 py-1.5 rounded-full bg-surface border border-border text-text-muted text-sm font-medium hover:bg-gray-50">
            نقطة شحن
          </button>
        </li>
        <li>
          <button className="px-4 py-1.5 rounded-full bg-surface border border-border text-text-muted text-sm font-medium hover:bg-gray-50">
            مخابز
          </button>
        </li>
        <li>
          <button className="px-4 py-1.5 rounded-full bg-surface border border-border text-text-muted text-sm font-medium hover:bg-gray-50">
            صيدليات
          </button>
        </li>
        <li>
          <button className="px-4 py-1.5 rounded-full bg-surface border border-border text-text-muted text-sm font-medium hover:bg-gray-50">
            إنترنت
          </button>
        </li>
      </ul>
    </div>
  );
}
