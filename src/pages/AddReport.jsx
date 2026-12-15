import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import servicesData from "../data/services.json";
import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";

export default function AddReport() {
  const { id } = useParams();
  const service = servicesData.find((s) => s.id === id);

  const [selectedStatus, setSelectedStatus] = useState("");
  const [note, setNote] = useState("");
  const navigate = useNavigate();

  if (!service) {
    return <div>الخدمة غير موجودة</div>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedStatus) {
      alert("الرجاء اختيار حالة الخدمة أولاً");
      return;
    }
    const saved =
      JSON.parse(localStorage.getItem("my_services")) || servicesData;
    const newReport = {
      id: Date.now().toString(),
      status: selectedStatus,
      note: note,
      lastUpdated: new Date().toISOString(),
    };
    const updatedServices = saved.map((s) => {
      if (s.id === id) {
        return {
          ...s,
          status: selectedStatus,
          lastUpdated: new Date().toISOString(),
          reports: [newReport, ...s.reports],
        };
      }
      return s;
    });
    localStorage.setItem("my_services", JSON.stringify(updatedServices));
    navigate(`/service/${id}`);
  };

  const statuses = [
    { value: "available", label: "متوفر" },
    { value: "limited", label: "محدود" },
    { value: "unavailable", label: "غير متوفر" },
    { value: "unconfirmed", label: "غير مؤكد" },
  ];

  return (
    <div className="min-h-screen bg-bg-main">
      <Navbar />

      <div className="max-w-2xl mx-auto p-4 mt-10">
        <div className="bg-surface rounded-xl border border-border p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-text-main mb-2">
            إضافة تقرير جديد
          </h2>
          <p className="text-text-muted mb-6">
            لخدمة:{" "}
            <span className="font-bold text-text-main">{service.name}</span>
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <label className="block font-medium text-text-main mb-3">
                ما هي الحالة الحالية؟
              </label>
              <div className="flex flex-wrap gap-2">
                {statuses.map((s) => (
                  <button
                    type="button"
                    key={s.value}
                    onClick={() => setSelectedStatus(s.value)}
                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                      selectedStatus === s.value
                        ? "bg-brand-600 text-white border-brand-600"
                        : "bg-surface text-text-muted border-border hover:bg-gray-50"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-medium text-text-main mb-2">
                ملاحظة (اختياري)
              </label>
              <textarea
                rows="4"
                placeholder="أضف أي تفاصيل إضافية هنا..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-surface text-text-main focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all resize-none"
              ></textarea>
            </div>

            <div className="flex items-center gap-4 mt-2">
              <button
                type="submit"
                disabled={!selectedStatus}
                className={`px-6 py-2.5 rounded-lg font-medium transition-colors flex-1 ${
                  !selectedStatus
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-brand-600 text-white hover:bg-brand-700"
                }`}
              >
                إرسال التقرير
              </button>

              <Link
                to={`/service/${service.id}`}
                className="px-6 py-2.5 rounded-lg font-medium text-text-muted hover:bg-gray-100 transition-colors text-center"
              >
                إلغاء
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
