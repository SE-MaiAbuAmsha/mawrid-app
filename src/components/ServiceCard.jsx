import React from "react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import useTimeAgo from "../hooks/useTimeAgo";

export default function ServiceCard({
  id,
  name,
  type,
  location,
  status,
  lastUpdated,
}) {
  const timeAgo = useTimeAgo(lastUpdated);

  return (
    <Link
      to={`/service/${id}`}
      className="block bg-surface rounded-xl border border-border shadow-sm p-4 hover:shadow-md transition-shadow cursor-pointer flex flex-col gap-3"
    >
      {/* 1. الصف العلوي: الاسم والشارة */}
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-bold text-text-main text-lg leading-tight">
          {name}
        </h3>
        <StatusBadge status={status} />
      </div>

      {/* 2. الصف الأوسط: النوع والموقع */}
      <div className="flex items-center gap-2 text-sm text-text-muted">
        <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-600 font-medium">
          {type}
        </span>
        <span>•</span>
        <span>{location}</span>
      </div>

      {/* 3. الصف السفلي: وقت التحديث */}
      <div className="flex items-center justify-between mt-2 pt-3 border-t border-border">
      <span className="text-xs text-text-muted">آخر تحديث: {timeAgo}</span>
      </div>
    </Link>
  );
}
