import axios from "axios";
import React, { useState } from "react";

export default function AddMaterial() {

  const [Meterial, SetMeterial] = useState([]);

  const handlesubmit = async (e) => {
    e.preventDefault();

    const data = {
      MaterialName: e.target.MaterialName.value,
      Order: e.target.Order.value,
      status: e.target.status.value
    };

    try {

      const res = await axios.post(
        "http://localhost:5000/api/meterial/create", data);
      console.log("Material Added:", res.data);
      SetMeterial(res.data);
      alert("Material Added Successfully");
      e.target.reset();

    } 
    catch(error){
      console.log("Error:", error);
      alert("Material Add Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-4xl">

        {/* Page Title */}
        <h1 className="mb-6 text-[2.1rem] font-semibold tracking-[-0.04em] text-gray-900">
          Add Material
        </h1>

        {/* Form Card */}
        <div className="rounded-[20px] border border-gray-200 bg-gray-50 p-6 shadow-sm">

          <h2 className="mb-6 text-[2rem] font-semibold tracking-[-0.04em] text-gray-900">
            Create a new material
          </h2>

          <form
            onSubmit={handlesubmit}
            className="space-y-5"
          >

            {/* Material Name */}
            <label className="block">
              <span className="mb-2 block text-base font-medium text-gray-900">
                Material Name
              </span>

              <input
                type="text"
                placeholder="Enter material name"
                name="MaterialName"
                className="h-14 w-full rounded-xl border border-gray-200 bg-white px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </label>

            {/* Order & Status */}
            <div className="grid gap-5 md:grid-cols-2">

              {/* Order */}
              <label className="block">
                <span className="mb-2 block text-base font-medium text-gray-900">
                  Order
                </span>

                <input
                  type="number"
                  min="1"
                  name="Order"
                  className="h-14 w-full rounded-xl border border-gray-200 bg-white px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </label>

              {/* Status */}
              <label className="block">
                <span className="mb-2 block text-base font-medium text-gray-900">
                  Status
                </span>

                <select
                  name="status"
                  className="h-14 w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-10 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </label>

            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-4 pt-2">

              <button
                type="button"
                onClick={(e) => e.target.form.reset()}
                className="inline-flex h-12 w-36 items-center justify-center rounded-xl border border-gray-200 bg-white text-base font-medium text-gray-900 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="inline-flex h-12 w-36 items-center justify-center rounded-xl bg-blue-500 text-base font-medium text-white transition hover:bg-blue-600"
              >
                Save Material
              </button>

            </div>

          </form>
        </div>
      </div>
    </div>
  );
}