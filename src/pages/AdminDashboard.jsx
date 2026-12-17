
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import {FaBriefcase, FaComments, FaTrophy, FaChartLine, FaCalendarAlt, FaArrowRight} from "react-icons/fa";
import { Cartcontext } from "../context/MainContext";
import ApplicationCard from "../common/ApplicationCard";
import EmptyState from "../common/EmptyState";

export default function AdminDashboard() {
  const { applications, updateStatus } = useContext(Cartcontext);

  const total = applications.length;

  const count = (status) =>
    applications.filter((item) => item.status === status).length;

  const applied = count("Applied");
  const interview = count("Interview");
  const offers = count("Offer");
  const rejected = count("Rejected");

  const responseRate = total
    ? Math.round(((interview + offers + rejected) / total) * 100)
    : 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = applications
    .filter(
      (item) =>
        item.status === "Interview" &&
        item.interviewDate &&
        new Date(item.interviewDate + "T00:00:00") >= today
    )
    .sort(
      (a, b) =>
        new Date(a.interviewDate + "T00:00:00") -
        new Date(b.interviewDate + "T00:00:00")
    )
    .slice(0, 5);

  const stats = [
    {
      title: "Total Applications",
      value: total,
      description: "All applications",
      icon: <FaBriefcase />,
      color: "bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300",
    },
    {
      title: "Interviews",
      value: interview,
      description: "Interview stage",
      icon: <FaComments />,
      color: "bg-violet-50 text-violet-600 dark:bg-violet-950 dark:text-violet-300",
    },
    {
      title: "Offers",
      value: offers,
      description: "Job offers received",
      icon: <FaTrophy />,
      color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300",
    },
    {
      title: "Response Rate",
      value: `${responseRate}%`,
      description: "Applications with a response",
      icon: <FaChartLine />,
      color: "bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-300",
    },
  ];

  const statusCards = [
    {
      label: "Applied",
      value: applied,
      color: "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950 dark:text-indigo-300",
    },
    {
      label: "Interview",
      value: interview,
      color: "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-900 dark:bg-violet-950 dark:text-violet-300",
    },
    {
      label: "Offer",
      value: offers,
      color: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300",
    },
    {
      label: "Rejected",
      value: rejected,
      color: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-300",
    },
  ];

  return (
    <div className="space-y-8">

      {/* Dashboard Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Overview
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Track your job search progress in one place.
          </p>
        </div>

        <Link
          to="/applications/add"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 dark:shadow-none"
        >
          + Add Application
          <FaArrowRight className="text-xs" />
        </Link>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                  {item.title}
                </p>
                <h3 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white">
                  {item.value}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {item.description}
                </p>
              </div>

              <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${item.color}`}>
                {item.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Application Pipeline */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-slate-900">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Application Status
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Current status of your applications.
            </p>
          </div>

          <Link
            to="/applications"
            className="shrink-0 text-sm font-bold text-indigo-600 transition hover:text-indigo-400"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {statusCards.map((item) => (
            <div
              key={item.label}
              className={`rounded-xl border p-4 ${item.color}`}
            >
              <p className="text-sm font-semibold opacity-80">
                {item.label}
              </p>
              <p className="mt-2 text-3xl font-extrabold">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Interviews */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-slate-900">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Upcoming Interviews
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Your scheduled interviews.
            </p>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-lg text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
            <FaCalendarAlt />
          </div>
        </div>

        {upcoming.length ? (
          <div className="space-y-3">
            {upcoming.map((item) => (
              <Link
                key={item.id}
                to={`/applications/${item.id}`}
                className="block rounded-xl border border-slate-200 p-4 transition hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-white">
                      {item.role}
                    </p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {item.company}
                    </p>
                  </div>

                  <span className="inline-flex w-fit items-center rounded-lg bg-indigo-50 px-3 py-2 text-sm font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
                    {new Date(
                      item.interviewDate + "T00:00:00"
                    ).toLocaleDateString("en-IN")}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-slate-50 px-4 py-10 text-center dark:bg-slate-800">
            <FaCalendarAlt className="mx-auto mb-3 text-3xl text-slate-300" />
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No upcoming interviews. Add an interview date to an application.
            </p>
          </div>
        )}
      </section>

      {/* Recent Applications */}
      <section>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Recent Applications
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Your latest job applications.
            </p>
          </div>

          <Link
            to="/applications"
            className="shrink-0 text-sm font-bold text-indigo-600 transition hover:text-indigo-400"
          >
            View all →
          </Link>
        </div>

        {applications.length ? (
          <div className="space-y-3">
            {applications.slice(0, 5).map((item) => (
              <ApplicationCard
                key={item.id}
                application={item}
                onStatusChange={updateStatus}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No applications yet"
            description="Start tracking your job search by adding your first application."
            actionText="Add Application"
            actionLink="/applications/add"
          />
        )}
      </section>
    </div>
  );
}
