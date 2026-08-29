import React from "react";

const statusStyles = {
  strong: { bar: "bg-teal-500", badge: "badge-strong", label: "Strong" },
  developing: { bar: "bg-amber-500", badge: "badge-developing", label: "Developing" },
  gap: { bar: "bg-rose-500", badge: "badge-gap", label: "Gap" }
};

export default function SkillBar({ name, level, status }) {
  const s = statusStyles[status] || statusStyles.gap;
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-slate-700">{name}</span>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.badge}`}>{s.label}</span>
      </div>
      <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
        <div className={`h-full rounded-full ${s.bar} transition-all`} style={{ width: `${level}%` }} />
      </div>
    </div>
  );
}
