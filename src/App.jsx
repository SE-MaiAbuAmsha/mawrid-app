function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-surface border-b border-border shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* اللوجو واسم التطبيق */}
        <div className="flex items-center gap-3">
          {/* اللوجو - لاحظي استخدمنا bg-brand-600 */}
          <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
            م
          </div>

          {/* النصوص - لاحظي استخدمنا text-text-main و text-text-muted */}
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

function App() {
  return (
    <div className="min-h-screen bg-bg-main">
      <Navbar />

      <div className="max-w-4xl mx-auto p-4 mt-6">
        <p className="text-center text-text-muted">باقي المحتوى قريباً...</p>
      </div>
    </div>
  );
}

export default App;
