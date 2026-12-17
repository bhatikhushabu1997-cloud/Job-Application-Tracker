
import React from "react";

export default function StatusBadge({ status }) {
  const styles = {
    Applied:
      "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-200",

    Interview:
      "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-200",

    Offer:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200",

    Rejected:
      "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-200",
  };

  const currentStatus = status?.trim() || "Unknown";

  const badgeStyle =
    styles[currentStatus] ||
    "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300";

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold ${badgeStyle}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />

      {currentStatus}
    </span>
  );
}
