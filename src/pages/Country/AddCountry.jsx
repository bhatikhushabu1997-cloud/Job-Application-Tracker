import axios from "axios";
import React from "react";

export default function AddCountry() {

  const handlesubmit = async (e) => {
    e.preventDefault();

    const data = {
      countryName: e.target.countryName.value,
      countryCode: e.target.countryCode.value,
      region: e.target.region.value,
      status: e.target.status.value
    };

    try {

      const res = await axios.post(
        "http://localhost:5000/api/country/create",
        data
      );

      console.log("Country Added:", res.data);

      alert("Country Added Successfully");

      e.target.reset();

    } catch (error) {

      console.log("Error:", error.response?.data || error.message);

      alert("Country Add Failed");

    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-8 lg:px-10">

      <div className="mx-auto max-w-5xl">

        {/* Page Heading */}
        <h1 className="mb-6 text-[2.1rem] font-semibold tracking-[-0.04em] text-gray-900">
          Add Country
        </h1>

        {/* Form Card */}
        <div className="rounded-[20px] border border-gray-200 bg-gray-50 p-6 shadow-sm">

          <h2 className="mb-6 text-[2rem] font-semibold tracking-[-0.04em] text-gray-900">
            Create a new country
          </h2>

          <form
            onSubmit={handlesubmit}
            className="space-y-6"
          >

            {/* Country Name */}
            <label className="block">

              <span className="mb-2 block text-base font-medium text-gray-900">
                Country Name
              </span>

              <input
                type="text"
                name="countryName"
                placeholder="Enter country name"
                required
                className="h-14 w-full rounded-xl border border-gray-200 bg-white px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />

            </label>

            {/* Country Code & Region */}
            <div className="grid gap-5 md:grid-cols-2">

              {/* Country Code */}
              <label className="block">

                <span className="mb-2 block text-base font-medium text-gray-900">
                  Country Code
                </span>

                <input
                  type="text"
                  name="countryCode"
                  maxLength="3"
                  placeholder="IN"
                  required
                  className="h-14 w-full rounded-xl border border-gray-200 bg-white px-4 text-base uppercase text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />

              </label>

              {/* Region */}
              <label className="block">

                <span className="mb-2 block text-base font-medium text-gray-900">
                  Region
                </span>

                <input
                  type="text"
                  name="region"
                  placeholder="Enter region"
                  required
                  className="h-14 w-full rounded-xl border border-gray-200 bg-white px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />

              </label>

            </div>

            {/* Status */}
            <label className="block">

              <span className="mb-2 block text-base font-medium text-gray-900">
                Status
              </span>

              <select
                name="status"
                className="h-14 w-full rounded-xl border border-gray-200 bg-white px-4 pr-10 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>

            </label>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-4 pt-2">

              {/* Cancel */}
              <button
                type="button"
                onClick={(e) => e.target.form.reset()}
                className="inline-flex h-12 w-36 items-center justify-center rounded-xl border border-gray-200 bg-white text-base font-medium text-gray-900 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              {/* Save */}
              <button
                type="submit"
                className="inline-flex h-12 w-36 items-center justify-center rounded-xl bg-blue-500 text-base font-medium text-white transition hover:bg-blue-600"
              >
                Save Country
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}