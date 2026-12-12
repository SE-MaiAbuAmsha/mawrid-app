export default function ServiceCardSkeleton() {
  return (
    <div className="bg-surface rounded-xl border border-border shadow-sm p-4 flex flex-col gap-3 animate-pulse">
      <div className="flex items-start justify-between gap-4">
        <div className="h-6 bg-gray-200 rounded w-1/2"></div>
        <div className="h-6 bg-gray-200 rounded-full w-20"></div>
      </div>

      <div className="flex items-center gap-2 mt-1">
        <div className="h-5 bg-gray-200 rounded w-16"></div>
        <div className="h-5 bg-gray-200 rounded w-24"></div>
      </div>

      <div className="flex items-center justify-between mt-2 pt-3 border-t border-border">
        <div className="h-4 bg-gray-200 rounded w-24"></div>
      </div>
    </div>
  );
}
