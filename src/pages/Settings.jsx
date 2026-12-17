
import React, { useContext, useState } from "react";
import { FaUser, FaTrash, FaMoon, FaSave, FaSun } from "react-icons/fa";

import { Cartcontext } from "../context/MainContext";
import ConfirmModal from "../common/ConfirmModal";

export default function Settings() {
  const {user, setUser, clearAllData, darkMode, setDarkMode} = useContext(Cartcontext);

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [message, setMessage] = useState("");
  const [confirm, setConfirm] = useState(false);

  // Save Profile Settings
  const save = (e) => {
    e.preventDefault();

    setUser({
      name: name.trim() || "Job Seeker",
      email: email.trim(),
    });

    setMessage("Profile settings saved successfully.");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-7">

      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600">
          <span className="h-2 w-2 rounded-full bg-indigo-600"></span>
          ACCOUNT PREFERENCES
        </div>

        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Settings
        </h1>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Manage your profile and preferences.
        </p>
      </div>

      {/* Success Message */}
      {message && (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-400">
          <FaSave />
          {message}
        </div>
      )}

      {/* Profile Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">

        <div className="mb-7 flex items-center gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            <FaUser />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Profile Information
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Update your profile information.
            </p>
          </div>
        </div>

        <form onSubmit={save} className="max-w-xl space-y-5">

          {/* Name */}
          <div>
            <label
              htmlFor="settings-name"
              className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
            >
              Full Name
            </label>

            <input
              id="settings-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-800 dark:focus:ring-indigo-500/10"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="settings-email"
              className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
            >
              Email Address
            </label>

            <input
              id="settings-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-800 dark:focus:ring-indigo-500/10"
            />
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 active:translate-y-0 dark:shadow-none"
          >
            <FaSave />
            Save Changes
          </button>

        </form>
      </section>

      {/* Dark Mode Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              {darkMode ? <FaMoon /> : <FaSun />}
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Appearance
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Switch between light and dark appearance.
              </p>

              <p className="mt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                Current mode: {darkMode ? "Dark Mode" : "Light Mode"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
              darkMode
                ? "bg-slate-800 text-white hover:bg-slate-700"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
            {darkMode ? "Turn Off Dark Mode" : "Turn On Dark Mode"}
          </button>

        </div>
      </section>

      {/* Danger Zone */}
      <section className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm sm:p-7 dark:border-red-900/60 dark:bg-slate-900">

        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-lg text-red-600 dark:bg-red-500/10 dark:text-red-400">
            <FaTrash />
          </div>

          <div>
            <h2 className="text-lg font-bold text-red-600 dark:text-red-400">
              Danger Zone
            </h2>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Destructive actions for your account data
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-red-50/70 p-4 dark:bg-red-950/20">
          <p className="mb-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
            Remove all applications and saved job records from this browser.
            This action cannot be undone.
          </p>

          <button
            type="button"
            onClick={() => setConfirm(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-600 hover:text-white dark:border-red-900 dark:bg-slate-900 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white"
          >
            <FaTrash />
            Clear Application Data
          </button>
        </div>
      </section>

      {/* Confirmation Modal */}
      <ConfirmModal
        open={confirm}
        title="Clear all application data?"
        message="All tracked applications and saved job records will be deleted. This cannot be undone."
        onCancel={() => setConfirm(false)}
        onConfirm={() => {
          clearAllData();
          setConfirm(false);
          setMessage("Application data cleared.");
        }}
      />

    </div>
  );
}
