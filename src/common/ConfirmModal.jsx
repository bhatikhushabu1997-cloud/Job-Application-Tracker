
import React from "react";
import {
  FaExclamationTriangle,
  FaTimes,
  FaTrashAlt,
} from "react-icons/fa";

export default function ConfirmModal({
  open,
  title = "Delete application?",
  message,
  onCancel,
  onConfirm,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title"
        className="relative w-full max-w-md animate-[modalIn_0.2s_ease-out] rounded-2xl border border-slate-100 bg-white p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <FaTimes />
        </button>

        {/* Warning Icon */}
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-2xl text-red-600">
          <FaExclamationTriangle />
        </div>

        {/* Heading */}
        <h2
          id="confirm-modal-title"
          className="mt-5 text-xl font-bold tracking-tight text-slate-900"
        >
          {title}
        </h2>

        {/* Description */}
        <p className="mt-2 text-sm leading-6 text-slate-500">
          {message || "This action cannot be undone."}
        </p>

        {/* Buttons */}
        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-[0.98]"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-red-200 transition hover:bg-red-700 active:scale-[0.98]"
          >
            <FaTrashAlt className="text-xs" />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
