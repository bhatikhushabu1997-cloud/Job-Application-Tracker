import axios from "axios";
import React, { useState } from "react";

export default function AddColor() {
  const [color, setColor] = useState("#465fff");

  const handlesubmit = (e) => {
    e.preventDefault();

    const data = {
      colorName: e.target.colorName.value,
      colorcode: e.target.colorcode.value,
      order: e.target.order.value,
      status: e.target.status.value,
    };

    axios
      .post("http://localhost:5000/api/color/create", data)
      .then((res) => {
        console.log("Color added successfully:", res.data);
        alert("Color added successfully!");
      })
      
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1100px]">

        {/* Page Title */}
        <h1 className="mb-6 text-[2.15rem] font-semibold tracking-[-0.04em] text-gray-900">
          Add Color
        </h1>

        {/* Main Card */}
        <div className="rounded-[20px] border border-gray-200 bg-gray-50 p-5 sm:p-7">

          {/* Card Heading */}
          <h2 className="mb-5 text-[2rem] font-semibold tracking-[-0.04em] text-gray-900">
            Create a new color variant
          </h2>

          <form onSubmit={handlesubmit} className="space-y-5">

            {/* Color Name */}
            <label className="block">
              <span className="mb-2 block text-base font-medium text-gray-900">
                Color Name
              </span>

              <input
                type="text"
                placeholder="Enter color name"
                name="colorName"
                className="h-14 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </label>

            {/* Color Picker */}
            <label className="block">
              <span className="mb-2 block text-base font-medium text-gray-900">
                Color Picker
              </span>

              <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-3">

                {/* Color Picker */}
                <input
                  type="color"
                  name="colorpicker"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="h-12 w-14 cursor-pointer rounded-lg border-0 bg-transparent p-0"
                />

                {/* Color Code */}
                <input
                  type="text"
                  name="colorcode"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="h-14 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />

              </div>
            </label>

            {/* Order + Status */}
            <div className="grid gap-5 md:grid-cols-2">

              {/* Order */}
              <label className="block">
                <span className="mb-2 block text-base font-medium text-gray-900">
                  Order
                </span>

                <input
                  type="number"
                  min="1"
                  name="order"
                  className="h-14 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </label>

              {/* Status */}
              <label className="block">
                <span className="mb-2 block text-base font-medium text-gray-900">
                  Status
                </span>

                <select
                  defaultValue="active"
                  name="status"
                  className="h-14 w-full  rounded-xl border border-gray-200 bg-gray-50 px-4 pr-10 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </label>

            </div>

            {/* Color Preview */}
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">

              <p className="text-base text-gray-900">
                Color Preview
              </p>

              <div className="mt-3 flex flex-col items-center justify-center">

                <span
                  className="inline-flex h-20 w-20 items-center justify-center rounded-full border border-gray-200 shadow-sm"
                  style={{ backgroundColor: color }}
                ></span>

                <div>
                  <p className="mt-4 text-center text-xl font-medium text-gray-900">
                    {color}
                  </p>

                </div>

              </div>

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
                className="inline-flex h-12 w-36 items-center justify-center rounded-xl bg-blue-500 text-base font-medium text-white transition hover:bg-blue-600"
              >
                Save Color
              </button>

            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
