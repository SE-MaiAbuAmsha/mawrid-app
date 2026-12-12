import useOnlineStatus from "../hooks/useOnlineStatus";

export default function OfflineBanner() {
  const isOnline = useOnlineStatus();

  // إذا كان النت شغال، ما نعرض أي شي (null)
  if (isOnline) return null;

  return (
    <div className="bg-yellow-100 text-yellow-800 text-sm font-medium px-4 py-2 text-center border-b border-yellow-200 flex items-center justify-center gap-2 sticky top-0 z-50">
      <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
      أنت غير متصل بالإنترنت — البيانات المعروضة قد تكون قديمة.
    </div>
  );
}
