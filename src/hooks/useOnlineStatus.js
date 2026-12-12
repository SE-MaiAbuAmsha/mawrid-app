import { useState, useEffect } from "react";

export default function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    // دالة بتشتغل لما النت يرجع
    const handleOnline = () => setIsOnline(true);
    // دالة بتشتغل لما النت يفصل
    const handleOffline = () => setIsOnline(false);

    // بنضيف المستمعين (Listeners) لأحداث المتصفح
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // دالة التنظيف: لما الكومبوننت ينشال، بنشيل المستمعين عشان ما نسبب مشاكل بالذاكرة
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
}
