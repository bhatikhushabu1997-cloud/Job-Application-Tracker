
import React from "react";
import { NavLink, Link } from "react-router-dom";

import {
  FaBriefcase,
  FaThLarge,
  FaClipboardList,
  FaCompass,
  FaCog,
} from "react-icons/fa";

const links = [
  {
    to: "/",
    label: "Dashboard",
    icon: <FaThLarge />,
    end: true,
  },
  {
    to: "/applications",
    label: "Applications",
    icon: <FaClipboardList />,
  },
  {
    to: "/explore-jobs",
    label: "Explore Jobs",
    icon: <FaCompass />,
  },
  {
    to: "/settings",
    label: "Settings",
    icon: <FaCog />,
  },
];

export default function Sidebar() {
  return (
    <aside className="relative z-30 flex w-full flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 lg:fixed lg:inset-y-0 lg:left-0 lg:w-[250px]">

      {/* Logo */}
      <Link
        to="/"
        className="flex h-[76px] shrink-0 items-center gap-3 border-b border-slate-100 px-6 dark:border-slate-800"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-lg text-white shadow-md shadow-indigo-200 dark:shadow-none">
          <FaBriefcase />
        </div>

        <div>
          <p className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
            CareerFlow
          </p>

          <p className="text-[10px] font-bold tracking-[2px] text-indigo-500">
            JOB TRACKER
          </p>
        </div>
      </Link>

      {/* Navigation Links */}
      <nav className="flex flex-1 gap-2 overflow-x-auto p-3 lg:flex-col lg:overflow-x-visible lg:overflow-y-auto">

        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `group flex min-w-fit items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 lg:w-full ${
                isActive
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-200 dark:shadow-none"
                  : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
              }`
            }
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center text-base">
              {link.icon}
            </span>

            <span>{link.label}</span>
          </NavLink>
        ))}

      </nav>

      {/* Bottom Message */}
      <div className="mx-4 mb-5 hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-4 text-white shadow-lg shadow-indigo-200/50 dark:shadow-none lg:block">

        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 text-lg">
          <FaBriefcase />
        </div>

        <p className="text-sm font-bold">
          Keep applying 🚀
        </p>

        <p className="mt-2 text-xs leading-5 text-indigo-100">
          Your next opportunity could be one application away.
        </p>

        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-2/3 rounded-full bg-white" />
        </div>

        <p className="mt-2 text-[10px] text-indigo-100">
          Keep moving towards your goals!
        </p>
      </div>

    </aside>
  );
}
