
import React from "react";
import { Link } from "react-router-dom";
import { FaFolderOpen, FaArrowRight } from "react-icons/fa";

export default function EmptyState({
  title,
  description,
  actionText,
  actionLink,
}) {
  return (
    <div className="flex w-full flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">

      {/* Icon */}
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-50 text-3xl text-indigo-600 ring-8 ring-indigo-50/50">
        <FaFolderOpen />
      </div>

      {/* Title */}
      <h3 className="mt-6 text-xl font-bold tracking-tight text-slate-800">
        {title || "Nothing here yet"}
      </h3>

      {/* Description */}
      <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
        {description || "There is no data available at the moment."}
      </p>

      {/* Action Button */}
      {actionText && actionLink && (
        <Link
          to={actionLink}
          className="mt-6 inline-flex items-center justify-center gap-3 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-100 transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-lg active:translate-y-0"
        >
          {actionText}
          <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      )}

    </div>
  );
}
