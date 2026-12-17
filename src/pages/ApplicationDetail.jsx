
import React, { useContext, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";

import {
  FaArrowLeft,
  FaBuilding,
  FaMapMarkerAlt,
  FaBriefcase,
  FaExternalLinkAlt,
  FaPlus,
  FaTrash,
  FaEdit,
  FaCalendarAlt,
  FaMoneyBillWave,
} from "react-icons/fa";

import { Cartcontext } from "../context/MainContext";

import StatusBadge from "../common/StatusBadge";
import EmptyState from "../common/EmptyState";
import ConfirmModal from "../common/ConfirmModal";

export default function ApplicationDetail() {
  const { id } = useParams();

  const {
    applications,
    updateStatus,
    addNote,
    deleteApplication,
  } = useContext(Cartcontext);

  const [note, setNote] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [deleted, setDeleted] = useState(false);

  const application = applications.find(
    (item) => String(item.id) === String(id)
  );

  // Redirect after deleting application
  if (deleted) {
    return <Navigate to="/applications" replace />;
  }

  // Application not found
  if (!application) {
    return (
      <EmptyState
        title="Application not found"
        description="This application may have been deleted or does not exist."
        actionText="Back to Applications"
        actionLink="/applications"
      />
    );
  }

  // Add Note
  const submitNote = (e) => {
    e.preventDefault();

    if (!note.trim()) return;

    addNote(id, note.trim());
    setNote("");
  };

  // Delete Application
  const handleDelete = () => {
    deleteApplication(id);
    setConfirm(false);
    setDeleted(true);
  };

  // Format Date
  const date = (value) =>
    value
      ? new Date(value + "T00:00:00").toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "Not specified";

  return (
    <div className="space-y-6">

      {/* Back Button */}
      <Link
        to="/applications"
        className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
      >
        <FaArrowLeft />
        Back to Applications
      </Link>

      {/* Application Details */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

          <div className="flex items-start gap-4">

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-2xl text-indigo-600">
              <FaBuilding />
            </div>

            <div className="min-w-0">

              <h1 className="break-words text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {application.role}
              </h1>

              <p className="mt-2 text-base font-semibold text-slate-500">
                {application.company}
              </p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-500">

                {application.location && (
                  <span className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-indigo-500" />
                    {application.location}
                  </span>
                )}

                {application.jobType && (
                  <span className="flex items-center gap-2">
                    <FaBriefcase className="text-indigo-500" />
                    {application.jobType}
                  </span>
                )}

              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">

            <StatusBadge status={application.status} />

            <Link
              to={`/applications/edit/${id}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
            >
              <FaEdit />
              Edit
            </Link>

            <button
              type="button"
              onClick={() => setConfirm(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
            >
              <FaTrash />
              Delete
            </button>

          </div>
        </div>
      </section>

      {/* Application Information */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <FaCalendarAlt className="text-indigo-500" />
            Applied Date
          </div>

          <p className="mt-3 text-lg font-bold text-slate-900">
            {date(application.appliedDate)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <FaMoneyBillWave className="text-indigo-500" />
            Salary
          </div>

          <p className="mt-3 text-lg font-bold text-slate-900">
            {application.salary || "Not specified"}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 xl:col-span-1">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <FaCalendarAlt className="text-indigo-500" />
            Interview Date
          </div>

          <p className="mt-3 text-lg font-bold text-slate-900">
            {date(application.interviewDate)}
          </p>
        </div>

      </div>

      {/* Application Status */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

        <h2 className="text-lg font-bold text-slate-900">
          Application Status
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Update the current progress of your job application.
        </p>

        <select
          className="mt-5 w-full max-w-sm rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          value={application.status}
          onChange={(e) => updateStatus(id, e.target.value)}
        >
          {["Applied", "Interview", "Offer", "Rejected"].map(
            (status) => (
              <option key={status} value={status}>
                {status}
              </option>
            )
          )}
        </select>

      </section>

      {/* Job Posting */}
      {application.jobUrl && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

          <h2 className="text-lg font-bold text-slate-900">
            Job Posting
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            View the original job opportunity.
          </p>

          <a
            className="mt-4 inline-flex items-center gap-2 font-semibold text-indigo-600 transition hover:text-indigo-800"
            href={application.jobUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open Job Posting
            <FaExternalLinkAlt className="text-xs" />
          </a>

        </section>
      )}

      {/* Notes Timeline */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

        <h2 className="text-lg font-bold text-slate-900">
          Notes Timeline
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Keep track of important updates with dates.
        </p>

        {/* Add Note Form */}
        <form
          onSubmit={submitNote}
          className="mb-7 mt-5 flex flex-col gap-3 sm:flex-row"
        >

          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note..."
            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          />

          <button
            type="submit"
            disabled={!note.trim()}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-100 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FaPlus />
            Add Note
          </button>

        </form>

        {/* Notes List */}
        {application.notes?.length ? (
          <div className="space-y-6">

            {application.notes
              .slice()
              .reverse()
              .map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4"
                >

                  <div className="flex flex-col items-center">
                    <div className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-indigo-600 ring-4 ring-indigo-100" />
                    <div className="mt-2 min-h-8 w-px bg-slate-200" />
                  </div>

                  <div className="min-w-0 flex-1 rounded-xl bg-slate-50 p-4">
                    <p className="break-words text-sm leading-6 text-slate-700">
                      {item.text}
                    </p>

                    <p className="mt-3 text-xs font-medium text-slate-400">
                      {new Date(item.date).toLocaleString("en-IN")}
                    </p>
                  </div>

                </div>
              ))}

          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-xl text-indigo-400">
              <FaBriefcase />
            </div>

            <p className="mt-3 text-sm font-semibold text-slate-600">
              No notes added yet.
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Add your first update using the field above.
            </p>
          </div>
        )}

      </section>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        open={confirm}
        message="This application and its notes will be permanently deleted."
        onCancel={() => setConfirm(false)}
        onConfirm={handleDelete}
      />

    </div>
  );
}
