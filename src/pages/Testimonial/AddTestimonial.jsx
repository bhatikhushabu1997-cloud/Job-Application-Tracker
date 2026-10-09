import React from "react";

export default function AddTestimonial() {
  return (
    <div className="min-h-screen bg-white px-4 py-6 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">

        {/* Page Heading */}
        <h1 className="mb-6 text-[2.1rem] font-semibold tracking-[-0.04em] text-gray-900">
          Add Testimonial
        </h1>

        {/* Main Card */}
        <div className="rounded-[20px] border border-gray-200 bg-white p-6 shadow-sm">

          <h2 className="mb-6 text-[2rem] font-semibold tracking-[-0.04em] text-gray-900">
            Create a new testimonial
          </h2>

          <form className="space-y-6">

            {/* Form Grid */}
            <div className="grid gap-5 md:grid-cols-2">

              {/* Customer Photo */}
              <label className="block md:col-span-2">
                <span className="mb-2 block text-base font-medium text-gray-900">
                  Customer Photo
                </span>

                <div className="flex items-center gap-4 rounded-xl border border-dashed border-gray-300 bg-white p-4">

                  {/* Profile Image */}
                  <div className="h-20 w-20 overflow-hidden rounded-full border border-gray-200 bg-gray-100">
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80"
                      alt="Customer"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* File Input */}
                  <input
                    type="file"
                    className="block w-full text-sm text-gray-700
                    file:mr-4 file:rounded-lg file:border-0
                    file:bg-blue-600 file:px-4 file:py-2
                    file:text-sm file:font-medium file:text-white
                    hover:file:bg-blue-700"
                  />
                </div>
              </label>

              {/* Full Name */}
              <label className="block">
                <span className="mb-2 block text-base font-medium text-gray-900">
                  Full Name
                </span>

                <input
                  type="text"
                  placeholder="Enter full name"
                  className="h-14 w-full rounded-xl border border-gray-200 bg-white px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </label>

              {/* Role */}
              <label className="block">
                <span className="mb-2 block text-base font-medium text-gray-900">
                  Role
                </span>

                <input
                  type="text"
                  placeholder="Marketing Director"
                  defaultValue="Marketing Director"
                  className="h-14 w-full rounded-xl border border-gray-200 bg-white px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </label>

              {/* Company */}
              <label className="block">
                <span className="mb-2 block text-base font-medium text-gray-900">
                  Company
                </span>

                <input
                  type="text"
                  placeholder="Company name"
                  defaultValue="Brand Studio"
                  className="h-14 w-full rounded-xl border border-gray-200 bg-white px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </label>

              {/* Rating */}
              <label className="block">
                <span className="mb-2 block text-base font-medium text-gray-900">
                  Rating
                </span>

                <select
                  defaultValue="5"
                  className="h-14 w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-10 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>
              </label>

              {/* Status */}
              <label className="block">
                <span className="mb-2 block text-base font-medium text-gray-900">
                  Status
                </span>

                <select
                  defaultValue="active"
                  className="h-14 w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-10 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </label>

              {/* Testimonial Review */}
              <label className="block md:col-span-2">
                <span className="mb-2 block text-base font-medium text-gray-900">
                  Testimonial Review
                </span>

                <textarea
                  rows="5"
                  placeholder="Write a customer review"
                  defaultValue="The product quality and support exceeded our expectations. The team was responsive, thoughtful, and genuinely invested in our success."
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                ></textarea>
              </label>

            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-4 pt-2">

              <button
                type="button"
                className="inline-flex h-12 w-36 items-center justify-center rounded-xl border border-gray-200 bg-white text-base font-medium text-gray-900 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="inline-flex h-12 w-36 items-center justify-center rounded-xl bg-blue-600 text-base font-medium text-white transition hover:bg-blue-700"
              >
                Save Testimonial
              </button>

            </div>

          </form>
        </div>
      </div>
    </div>
  );
}