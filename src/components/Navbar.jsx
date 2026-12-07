export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-surface border-b border-border shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
            م
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg font-bold text-text-main leading-tight">
              مَورد
            </h1>
            <p className="text-sm text-text-muted leading-tight">
              حي الرمال — القطاع الرابع
            </p>
          </div>
        </div>
      </div>
    </nav>
  );
}
