import { useParams, Link } from "react-router-dom";
import servicesData from "../data/services.json";
import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";
import { useState, useEffect } from "react";
import useTimeAgo from "../hooks/useTimeAgo";
import { isReportStale } from "../utils/timeLogic";

export default function ServiceDetails() {
  const { id } = useParams();

  const [services, setServices] = useState(servicesData);
  const service = services.find((s) => s.id === id);

  useEffect(() => {
    const saved = localStorage.getItem("my_services");
    if (saved) {
      setServices(JSON.parse(saved));
    }
  }, []);

  if (!service) {
    return (
      <div className="min-h-screen bg-bg-main">
        <Navbar />
        <div className="max-w-4xl mx-auto p-4 mt-10 text-center">
          <h2 className="text-2xl font-bold text-status-unavailable">
            عذراً، الخدمة غير موجودة
          </h2>
          <Link
            to="/"
            className="text-brand-600 mt-4 inline-block hover:underline"
          >
            العودة للرئيسية
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-main">
      <Navbar />
      <div className="max-w-4xl mx-auto p-4 mt-6">
        <Link
          to="/"
          className="text-brand-600 font-medium mb-6 inline-block hover:underline"
        >
          &rarr; رجوع للقائمة الرئيسية
        </Link>

        <div className="bg-surface rounded-xl border border-border p-6 shadow-sm">
          {/* 1. الهيدر: الاسم والشارة وزر الإضافة */}
          <div className="flex flex-col border-b border-border pb-4 mb-4 gap-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-text-main">
                {service.name}
              </h1>
              <StatusBadge status={service.status} />
            </div>

            <div>
              <Link
                to={`/service/${service.id}/add-report`}
                className="bg-brand-600 text-white px-4 py-2 rounded-lg inline-block hover:bg-brand-700 transition"
              >
                + إضافة تقرير جديد
              </Link>
            </div>
          </div>

          {/* 2. النوع والموقع */}
          <div className="flex gap-2 text-text-muted">
            <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-600">
              {service.type}
            </span>
            <span>•</span>
            <span>{service.location}</span>
          </div>

          {/* 3. قسم التقارير (هنا مكانه الصح) */}
          <div className="mt-6">
            <h3 className="font-bold text-text-main mb-4 text-lg">
              آخر التقارير
            </h3>

            {service.reports?.length > 0 ? (
              <div className="flex flex-col gap-3">
                {service.reports.map((report) => {
                  const timeAgo = useTimeAgo(report.lastUpdated);

                  // هنا نطبق منطق التقادم
                  const displayStatus = isReportStale(report.lastUpdated)
                    ? "unconfirmed"
                    : report.status;

                  return (
                    <div
                      key={report.id}
                      className="bg-gray-50 border border-border rounded-lg p-4 flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between">
                        <StatusBadge status={displayStatus} />
                        <span className="text-xs text-text-muted">
                          {timeAgo}
                        </span>
                      </div>

                      <p className="text-sm text-text-main leading-relaxed">
                        {report.note}
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-text-muted text-sm bg-gray-50 p-4 rounded-lg border border-border">
                لا يوجد تقارير حالياً. كن أول من يضيف تقريراً!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
