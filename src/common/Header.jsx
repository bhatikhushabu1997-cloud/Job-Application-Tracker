
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaMoon, FaSun, FaUserCircle, FaBriefcase } from "react-icons/fa";
import { Cartcontext } from "../context/MainContext";

export default function Header() {
  const { user, darkMode, setDarkMode, logout } = useContext(Cartcontext);

  return (
    <header className="sticky top-0 z-50 flex h-[76px] w-full items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 sm:px-6 lg:px-8">

      {/* Logo & Website Name */}
      <Link to="/" className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-lg text-white shadow-md shadow-indigo-200 dark:shadow-none">
          <FaBriefcase />
        </div>

        <div>
          <p className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
            CareerFlow
          </p>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Your career, organized.
          </p>
        </div>
      </Link>

      {/* Header Actions */}
      <div className="flex items-center gap-2 sm:gap-4">

        {/* Dark Mode Toggle */}
        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          title="Toggle dark mode"
          aria-label="Toggle dark mode"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-lg text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-yellow-400 dark:hover:border-indigo-500 dark:hover:bg-slate-700"
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        {/* User Profile */}
        <Link
          to="/settings"
          className="flex items-center gap-2 rounded-xl px-2 py-2 transition hover:bg-slate-100 dark:hover:bg-slate-800 sm:px-3"
        >
          <FaUserCircle className="text-2xl text-indigo-600" />

          <span className="hidden text-sm font-semibold text-slate-700 dark:text-slate-200 sm:block">
            {user?.name || "Job Seeker"}
          </span>
        </Link>

        {/* Logout Button */}
        <button
          type="button"
          onClick={logout}
          className="rounded-xl bg-indigo-600 px-3 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-indigo-700 active:scale-95 sm:px-5 sm:text-sm"
        >
          Logout
        </button>

      </div>
    </header>
  );
}
