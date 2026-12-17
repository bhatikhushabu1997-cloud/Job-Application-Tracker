
import React, { useContext, useState } from "react";
import { Navigate } from "react-router-dom";
import {FaBriefcase, FaEnvelope, FaUser, FaArrowRight, FaChartLine, FaCheckCircle, FaRegCalendarCheck, FaLock, FaStar, } from "react-icons/fa";
import { Cartcontext } from "../context/MainContext";

export default function Log() {
  const { user, login } = useContext(Cartcontext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  if (user) {
    return <Navigate to="/" replace />;
  }

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    login(name.trim(), email.trim());
  };

  const features = [
    {
      icon: <FaChartLine />,
      title: "Track your progress",
      description: "Monitor all applications in one place",
    },
    {
      icon: <FaRegCalendarCheck />,
      title: "Stay organized",
      description: "Never miss interviews or follow-ups",
    },
    {
      icon: <FaCheckCircle />,
      title: "Achieve your goals",
      description: "Move closer to your dream opportunity",
    },
  ];

  return (
    <main className="h-[100dvh] w-full overflow-hidden bg-slate-50">
      <div className="grid h-full w-full grid-cols-1 lg:grid-cols-2">

        {/* LEFT SECTION */}
        <section className="relative hidden h-full flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 px-8 py-6 text-white lg:flex xl:px-12 2xl:px-16">

          {/* Background Decorations */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="pointer-events-none absolute right-20 top-1/2 h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl" />

          {/* Logo */}
          <div className="relative z-10 flex shrink-0 items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-xl shadow-lg backdrop-blur">
              <FaBriefcase />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-wide xl:text-2xl">
                CareerFlow
              </h1>
              <p className="text-[9px] font-semibold tracking-[3px] text-indigo-200">
                CAREER MANAGEMENT
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 my-auto w-full max-w-xl py-5">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-semibold tracking-wider text-indigo-100 backdrop-blur xl:text-xs">
              <FaStar className="text-yellow-300" />
              YOUR CAREER STARTS HERE
            </div>

            <h2 className="text-3xl font-extrabold leading-tight xl:text-4xl 2xl:text-5xl">
              Build your future.
              <span className="mt-1 block text-indigo-300">
                One opportunity at a time.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-6 text-indigo-100/80 xl:text-base xl:leading-7">
              Your complete job search companion. Track applications,
              manage interviews and stay focused on reaching your
              dream career.
            </p>

            {/* Features */}
            <div className="mt-6 space-y-3 xl:mt-8 xl:space-y-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] p-3 backdrop-blur-sm transition hover:bg-white/[0.12] xl:gap-4 xl:p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-400/20 text-lg text-indigo-200 xl:h-12 xl:w-12 xl:text-xl">
                    {feature.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-white xl:text-base">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-xs text-indigo-200/75 xl:text-sm">
                      {feature.description}
                    </p>
                  </div>

                  <FaCheckCircle className="shrink-0 text-indigo-300" />
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-6 flex items-center gap-5 xl:mt-8 xl:gap-6">
              <div>
                <h4 className="text-xl font-extrabold text-indigo-300 xl:text-2xl">
                  01
                </h4>
                <p className="mt-1 text-[10px] text-indigo-100 xl:text-xs">
                  Stay Focused
                </p>
              </div>

              <div className="h-9 w-px bg-white/20" />

              <div>
                <h4 className="text-xl font-extrabold text-indigo-300 xl:text-2xl">
                  02
                </h4>
                <p className="mt-1 text-[10px] text-indigo-100 xl:text-xs">
                  Stay Organized
                </p>
              </div>

              <div className="h-9 w-px bg-white/20" />

              <div>
                <h4 className="text-xl font-extrabold text-indigo-300 xl:text-2xl">
                  03
                </h4>
                <p className="mt-1 text-[10px] text-indigo-100 xl:text-xs">
                  Get Hired
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex shrink-0 justify-between border-t border-white/15 pt-4 text-[10px] text-indigo-200/70 xl:text-xs">
            <span>© 2026 CareerFlow</span>
            <span>Your career, your journey.</span>
          </div>
        </section>

        {/* RIGHT SECTION */}
        <section className="flex h-full min-h-0 items-center justify-center overflow-hidden bg-white px-5 py-4 sm:px-8 lg:px-10 xl:px-14">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="mb-5 flex items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-lg text-white shadow-lg shadow-indigo-200">
                <FaBriefcase />
              </div>

              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  CareerFlow
                </h2>
                <p className="text-[9px] font-bold tracking-[3px] text-indigo-500">
                  CAREER MANAGEMENT
                </p>
              </div>
            </div>

            {/* Heading */}
            <div className="mb-6">
              <div className="mb-3 flex items-center gap-2 text-[10px] font-bold tracking-[2px] text-indigo-600 xl:text-xs">
                <span className="h-2 w-2 rounded-full bg-indigo-600" />
                WELCOME BACK
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 xl:text-4xl">
                Let's get you
                <span className="block text-indigo-600">started!</span>
              </h2>

              <p className="mt-3 text-xs leading-6 text-slate-500 sm:text-sm">
                Sign in to manage your job applications and continue
                your career journey.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={submit} className="space-y-4 xl:space-y-5">

              {/* Name */}
              <div>
                <label
                  htmlFor="login-name"
                  className="mb-2 block text-xs font-bold text-slate-700 sm:text-sm"
                >
                  Full Name
                </label>

                <div className="group flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-indigo-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-100">
                  <FaUser className="text-sm text-slate-400 group-focus-within:text-indigo-600" />

                  <input
                    id="login-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className="w-full bg-transparent px-4 py-3 text-xs text-slate-800 outline-none placeholder:text-slate-400 sm:text-sm"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-2 block text-xs font-bold text-slate-700 sm:text-sm"
                >
                  Email Address
                </label>

                <div className="group flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-indigo-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-100">
                  <FaEnvelope className="text-sm text-slate-400 group-focus-within:text-indigo-600" />

                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full bg-transparent px-4 py-3 text-xs text-slate-800 outline-none placeholder:text-slate-400 sm:text-sm"
                  />
                </div>
              </div>


              {/* Submit */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition duration-300 hover:-translate-y-1 hover:bg-indigo-700 hover:shadow-xl active:translate-y-0"
              >
                <span>Continue to Dashboard</span>
                <FaArrowRight className="transition group-hover:translate-x-1" />
              </button>
            </form>

            {/* Demo Card */}
            <div className="mt-5 flex gap-3 rounded-xl border border-indigo-100 bg-indigo-50/70 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-base text-indigo-600">
                <FaCheckCircle />
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-800">
                  Quick Demo Access
                </h3>

                <p className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-xs">
                  Enter your name and email to get started. No password
                  or backend authentication required.
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-5 flex flex-col items-center gap-2 text-[10px] text-slate-400 sm:text-xs">
              <span>Made for your next big opportunity</span>

              <div className="flex items-center gap-2 font-semibold text-indigo-600">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Your career starts today
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
