import React, { useEffect, useState } from "react";
import api from "../api/api";

export default function Roadmap() {
  const [roadmap, setRoadmap] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = () => {
    api
      .get("/roadmap")
      .then(({ data }) => setRoadmap(data.roadmap))
      .catch((err) => setError(err.response?.data?.message || "Could not load roadmap."))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const toggleStep = async (order) => {
    const { data } = await api.patch(`/roadmap/${order}/toggle`);
    setRoadmap(data.roadmap);
  };

  if (loading) return <div className="min-h-[70vh] flex items-center justify-center text-slate-500">Loading roadmap…</div>;
  if (error) return <div className="max-w-xl mx-auto px-4 py-16 text-center text-rose-700">{error}</div>;

  const completed = roadmap.steps.filter((s) => s.completed).length;
  const pct = roadmap.steps.length ? Math.round((completed / roadmap.steps.length) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-bold text-navy-900 mb-1">Your personalized roadmap</h1>
      <p className="text-slate-500 mb-6">Path to becoming a <span className="font-semibold">{roadmap.career}</span></p>

      <div className="card mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-600">Overall progress</span>
          <span className="text-sm font-semibold text-brand-blue">{pct}%</span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-teal" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <ol className="relative border-l-2 border-slate-200 ml-3 space-y-6">
        {roadmap.steps.map((step) => (
          <li key={step.order} className="ml-6">
            <span
              className={`absolute -left-[11px] w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${
                step.completed ? "bg-brand-teal border-brand-teal text-white" : "bg-white border-slate-300 text-slate-400"
              }`}
            >
              {step.completed ? "✓" : step.order + 1}
            </span>
            <div className={`card !p-4 ${step.completed ? "opacity-70" : ""}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-navy-900">{step.order + 1}. {step.title}</h3>
                  <p className="text-sm text-slate-500 mt-1">{step.description}</p>
                </div>
                <button
                  onClick={() => toggleStep(step.order)}
                  className={`shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg border ${
                    step.completed ? "border-slate-200 text-slate-500 hover:bg-slate-50" : "border-brand-blue text-brand-blue hover:bg-blue-50"
                  }`}
                >
                  {step.completed ? "Mark incomplete" : "Mark complete"}
                </button>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
