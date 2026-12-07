import SearchBar from "./SearchBar";

export default function Hero() {
  return (
    <div className="flex flex-col gap-2 py-6">
      <h2 className="text-2xl font-bold text-text-main">
        حالة المرافق والخدمات الحيوية
      </h2>
      <p className="text-text-muted text-sm max-w-2xl leading-relaxed">
        تحديثات تشاركية ومباشرة من سكان الحي للتأكد من توفر الخدمات الأساسية قبل
        التوجه لها.
      </p>
      <div className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-brand-600 bg-brand-50 w-fit px-3 py-1 rounded-full">
        <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
        آخر تقرير منذ 4 دقائق
      </div>

      {/* استدعاء شريط البحث */}
      <SearchBar />
    </div>
  );
}
