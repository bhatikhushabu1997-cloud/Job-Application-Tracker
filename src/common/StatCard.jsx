
import React from "react";

export default function StatCard({
  title,
  value,
  description,
  icon,
  color = "bg-indigo-50 text-indigo-600",
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">

      {/* Card Content */}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
          {value}
        </p>

        <p className="mt-2 text-xs font-medium text-slate-400">
          {description}
        </p>
      </div>

      {/* Icon */}
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${color}`}
      >
        {icon}
      </div>

    </div>
  );
}
