
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaSearch,
  FaFilter,
  FaTrash,
  FaEdit,
  FaEye,
} from "react-icons/fa";

import { Cartcontext } from "../context/MainContext";
import ApplicationCard from "../common/ApplicationCard";
import EmptyState from "../common/EmptyState";
import ConfirmModal from "../common/ConfirmModal";

export default function AllApplication() {
  // Context
  const {
    applications,
    updateStatus,
    deleteApplication,
  } = useContext(Cartcontext);

  // States
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("newest");
  const [deleteId, setDeleteId] = useState(null);

  // Search and Filter
  let filtered = applications.filter((v) => {
    const match = `${v.company || ""} ${v.role || ""}`
      .toLowerCase()
      .includes(search.toLowerCase());

    return match && (status === "All" || v.status === status);
  });

  // Sorting
  filtered.sort((v, i) =>
    sort === "company"
      ? (v.company || "").localeCompare(i.company || "")
      : sort === "oldest"
      ? new Date(v.appliedDate || v.createdAt || 0) -
        new Date(i.appliedDate || i.createdAt || 0)
      : new Date(i.appliedDate || i.createdAt || 0) -
        new Date(v.appliedDate || v.createdAt || 0)
  );

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Applications
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Track and manage all your job applications.
          </p>
        </div>

        <Link
          to="/applications/add"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 dark:shadow-none"
        >
          + Add Application
        </Link>

      </div>

      {/* Search, Filter and Sort */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 md:grid-cols-3">

        {/* Search */}
        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800 dark:focus:ring-indigo-900"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search company or role..."
          />
        </div>

        {/* Status Filter */}
        <div className="relative">
          <FaFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

          <select
            className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800 dark:focus:ring-indigo-900"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>All</option>

            {["Applied", "Interview", "Offer", "Rejected"].map((v, i) => (
              <option key={i} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>

        {/* Sorting */}
        <select
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800 dark:focus:ring-indigo-900"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="newest">Applied date: Newest</option>
          <option value="oldest">Applied date: Oldest</option>
          <option value="company">Company A-Z</option>
        </select>

      </div>

      {/* Applications Count */}
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Showing{" "}
        <b className="font-bold text-slate-900 dark:text-white">
          {filtered.length}
        </b>{" "}
        of {applications.length} applications
      </p>

      {/* Applications List */}
      {filtered.length ? (
        <div className="space-y-4">

          {filtered.map((v, i) => (
            <div
              key={v.id}
              className="rounded-2xl transition"
            >

              <ApplicationCard
                application={v}
                onStatusChange={updateStatus}
              />

              {/* Action Buttons */}
              <div className="mt-3 flex justify-end gap-2">

                {/* View */}
                <Link
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-indigo-950"
                  title="View"
                  aria-label="View application"
                  to={`/applications/${v.id}`}
                >
                  <FaEye />
                </Link>

                {/* Edit */}
                <Link
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-indigo-950"
                  title="Edit"
                  aria-label="Edit application"
                  to={`/applications/edit/${v.id}`}
                >
                  <FaEdit />
                </Link>

                {/* Delete */}
                <button
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-100 bg-white text-red-500 shadow-sm transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 dark:border-red-900 dark:bg-slate-900 dark:hover:bg-red-950"
                  title="Delete"
                  aria-label="Delete application"
                  onClick={() => setDeleteId(v.id)}
                >
                  <FaTrash />
                </button>

              </div>

            </div>
          ))}

        </div>
      ) : (
        // Empty State
        <EmptyState
          title="No applications found"
          description="Try another search or filter, or add a new application."
          actionText="Add Application"
          actionLink="/applications/add"
        />
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        open={Boolean(deleteId)}
        message="This application will be permanently removed from your tracker."
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          deleteApplication(deleteId);
          setDeleteId(null);
        }}
      />

    </div>
  );
}
