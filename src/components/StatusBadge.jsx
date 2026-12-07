import React from "react";

export default function StatusBadge({ status }) {
  const statusConfig = {
    available: {
      label: "متوفر",
      classes: "bg-green-100 text-status-available border-green-200",
      dotColor: "bg-status-available",
    },
    limited: {
      label: "محدود",
      classes: "bg-orange-100 text-status-limited border-orange-200",
      dotColor: "bg-status-limited",
    },
    unavailable: {
      label: "غير متوفر",
      classes: "bg-red-100 text-status-unavailable border-red-200",
      dotColor: "bg-status-unavailable",
    },
    unconfirmed: {
      label: "غير مؤكد",
      classes: "bg-gray-100 text-status-unconfirmed border-gray-200",
      dotColor: "bg-status-unconfirmed",
    },
  };

  const currentStatus = statusConfig[status] || statusConfig.unconfirmed;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${currentStatus.classes}`}
    >
      {/* النقطة الملونة */}
      <span className={`w-2 h-2 rounded-full ${currentStatus.dotColor}`}></span>
      {/* النص */}
      {currentStatus.label}
    </span>
  );
}
