import React, { useEffect, useState } from "react";
import api from "../api/api";

const CATEGORY_LABEL = { course: "📘 Course", practice: "🛠️ Practice task", project: "🚀 Project" };

export default function Recommendations() {
  const [career, setCareer] = useState("");
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/recommendations")
      .then(({ data }) => {
        setCareer(data.career);
        setItems(data.recommendations);
      })
      .catch((err) => setError(err.response?.data?.message || "Could not load recommendations."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-[70vh] flex items-center justify-center text-slate-500">Finding the best resources for you…</div>;
  if (error) return <div className="max-w-xl mx-auto px-4 py-16 text-center text-rose-700">{error}</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-bold text-navy-900 mb-1">Recommended for you</h1>
      <p className="text-slate-500 mb-8">Picked based on your skill gaps for <span className="font-semibold">{career}</span>.</p>

      <div className="grid sm:grid-cols-2 gap-5">
        {items.map((item, i) => (
          <div key={i} className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400">{CATEGORY_LABEL[item.category]}</span>
              <span className="text-xs font-medium text-brand-blue bg-blue-50 px-2 py-0.5 rounded-full">{item.skill}</span>
            </div>
            <h3 className="font-semibold text-navy-900 mb-2">
              {item.url ? (
                <a href={item.url} target="_blank" rel="noreferrer" className="hover:underline">{item.title}</a>
              ) : (
                item.title
              )}
            </h3>
            <p className="text-sm text-slate-500 border-t border-slate-100 pt-2 mt-2">
              <span className="font-medium text-slate-600">Why: </span>{item.reason}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
