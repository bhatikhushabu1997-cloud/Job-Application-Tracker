
import React from "react";
import { Link } from "react-router-dom";
import { FaBuilding, FaCalendarAlt, FaChevronRight } from "react-icons/fa";

import StatusBadge from "./StatusBadge";

export default function ApplicationCard({
  application,
  onStatusChange,
}) {
  return (
    <div className="panel p-5 hover:shadow-md transition">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

        {/* Application Details */}
        <div className="flex gap-4 min-w-0">
          <div className="h-11 w-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <FaBuilding />
          </div>

          <div className="min-w-0">
            <h3 className="font-bold truncate">
              {application.role}
            </h3>

            <p className="muted text-sm mt-1">
              {application.company}
            </p>

            <div className="flex flex-wrap gap-4 mt-3 text-xs muted">

              {/* Applied Date */}
              {application.appliedDate && (
                <span className="flex gap-1 items-center">
                  <FaCalendarAlt />
                  {new Date(
                    application.appliedDate + "T00:00:00"
                  ).toLocaleDateString("en-IN")}
                </span>
              )}

              {/* Salary */}
              {application.salary && (
                <span>
                  {application.salary}
                </span>
              )}

              {/* Location */}
              {application.location && (
                <span>
                  {application.location}
                </span>
              )}

            </div>
          </div>
        </div>

        {/* Application Status and Actions */}
        <div className="flex flex-wrap items-center gap-3">

          <StatusBadge status={application.status} />

          <select
            aria-label="Change application status"
            value={application.status}
            onChange={(e) =>
              onStatusChange(application.id, e.target.value)
            }
            className="field w-auto"
          >
            {["Applied", "Interview", "Offer", "Rejected"].map(
              (status) => (
                <option key={status}>
                  {status}
                </option>
              )
            )}
          </select>

          {/* View Application */}
          <Link
            aria-label="View application"
            to={`/applications/${application.id}`}
            className="icon-btn"
          >
            <FaChevronRight />
          </Link>

        </div>
      </div>
    </div>
  );
}
