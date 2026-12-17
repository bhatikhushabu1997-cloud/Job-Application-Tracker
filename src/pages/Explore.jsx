
import React, { useContext, useEffect, useState } from "react";
import {FaSearch,
  FaMapMarkerAlt,
  FaExternalLinkAlt,
  FaBookmark,
  FaBriefcase,
  FaBuilding,
  FaRedo,
} from "react-icons/fa";
import { Cartcontext } from "../context/MainContext";
import { toast } from "react-toastify";

export default function Explore() {
  const { saveJob, savedJobs, darkMode } = useContext(Cartcontext);

  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Jobs API
  const fetchJobs = async (term) => {
    setLoading(true);
    setError("");

    try {
      const url = term
        ? `https://remotive.com/api/remote-jobs?search=${encodeURIComponent(term)}`
        : "https://remotive.com/api/remote-jobs";

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Unable to fetch jobs. Please try again.");
      }

      const data = await response.json();
      setJobs(data.jobs || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Load Jobs on Component Mount
  useEffect(() => {
    fetchJobs("");
  }, []);

  // Search Jobs
  const submit = (e) => {
    e.preventDefault();
    setQuery(search);
    fetchJobs(search);
  };

  // Save Job with Toast Notification
  const save = (job) => {
    const ok = saveJob(job);

    if (ok) {
      toast.success("Job saved to your tracker successfully!", {
        position: "top-right",
        autoClose: 2500,
        theme: darkMode ? "dark" : "light",
      });
    } else {
      toast.info("This job is already saved!", {
        position: "top-right",
        autoClose: 2500,
        theme: darkMode ? "dark" : "light",
      });
    }
  };

  // Check Saved Job
  const isSaved = (job) =>
    savedJobs?.some(
      (saved) => String(saved.id) === String(job.id)
    );

  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            <FaBriefcase />
            Career Opportunities
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Explore Jobs
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Find live remote jobs and add interesting roles to your tracker.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 dark:border-indigo-900 dark:bg-indigo-950">
          <FaBriefcase className="text-indigo-600 dark:text-indigo-400" />
          <span className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
            Discover your next opportunity
          </span>
        </div>
      </div>

      {/* Search Form */}
      <form
        onSubmit={submit}
        className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row"
      >
        <div className="relative flex-1">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search developer, design, marketing..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-500 dark:focus:bg-slate-800 dark:focus:ring-indigo-950"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 font-semibold text-white shadow-md shadow-indigo-100 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 dark:shadow-none"
        >
          <FaSearch />
          Search Jobs
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
          <p className="font-semibold">{error}</p>

          <button
            type="button"
            onClick={() => fetchJobs(query)}
            className="mt-3 inline-flex items-center gap-2 text-sm font-bold underline"
          >
            <FaRedo />
            Try again
          </button>
        </div>
      )}

      {/* Results Heading */}
      {!loading && !error && jobs.length > 0 && (
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              Available Opportunities
            </h2>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {jobs.length} jobs found
            </p>
          </div>

          <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
            Remote Jobs
          </span>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-5 flex gap-4">
                <div className="h-12 w-12 rounded-xl bg-slate-200 dark:bg-slate-700" />

                <div className="flex-1">
                  <div className="mb-3 h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-700" />
                  <div className="h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
                </div>
              </div>

              <div className="mb-3 h-3 w-full rounded bg-slate-200 dark:bg-slate-700" />
              <div className="mb-7 h-3 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />

              <div className="flex justify-between">
                <div className="h-8 w-24 rounded bg-slate-200 dark:bg-slate-700" />
                <div className="h-8 w-24 rounded bg-slate-200 dark:bg-slate-700" />
              </div>
            </div>
          ))}
        </div>
      ) : !error && jobs.length > 0 ? (

        /* Jobs List */
        <div className="grid gap-5 lg:grid-cols-2">
          {jobs.map((job) => (
            <article
              key={job.id}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700 dark:hover:shadow-black/20"
            >

              {/* Job Title and Company */}
              <div className="flex justify-between gap-3">
                <div className="flex min-w-0 gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                    <FaBuilding />
                  </div>

                  <div className="min-w-0">
                    <h2 className="line-clamp-2 text-base font-bold text-slate-800 transition group-hover:text-indigo-700 dark:text-slate-100 dark:group-hover:text-indigo-400">
                      {job.title}
                    </h2>

                    <p className="mt-1 truncate text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                      {job.company_name}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                    isSaved(job)
                      ? "bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400"
                      : "bg-slate-100 text-slate-500 hover:bg-indigo-100 hover:text-indigo-600 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-indigo-950 dark:hover:text-indigo-400"
                  }`}
                  title="Save to tracker"
                  onClick={() => save(job)}
                >
                  <FaBookmark />
                </button>
              </div>

              {/* Job Details */}
              <div className="mt-5 flex flex-wrap gap-3">
                <span className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  <FaMapMarkerAlt className="text-indigo-500 dark:text-indigo-400" />
                  {job.candidate_required_location || "Remote"}
                </span>

                {job.job_type && (
                  <span className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    {job.job_type}
                  </span>
                )}
              </div>

              {/* Salary - Normal Text */}
              {job.salary && (
                <div className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-300">
                  Salary: {job.salary}
                </div>
              )}

              {/* Job Actions */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                  Remote listing
                </span>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    className="text-xs font-bold text-indigo-600 transition hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300"
                    onClick={() => save(job)}
                  >
                    {isSaved(job) ? "Saved" : "Save to tracker"}
                  </button>

                  <a
                    href={job.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700"
                  >
                    View Job
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

      ) : !error ? (

        /* No Jobs Found */
        <div className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-2xl text-indigo-500 dark:bg-indigo-950 dark:text-indigo-400">
            <FaSearch />
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-800 dark:text-slate-100">
            No jobs found
          </h3>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Try another keyword to find more opportunities.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setQuery("");
              fetchJobs("");
            }}
            className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
          >
            View All Jobs
          </button>
        </div>

      ) : null}

      {/* Footer Note */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs leading-6 text-slate-500 dark:text-slate-400">
          Listings provided by Remotive. Saved jobs are added to your
          Applications list with status "Applied".
        </p>
      </div>
    </div>
  );
}
