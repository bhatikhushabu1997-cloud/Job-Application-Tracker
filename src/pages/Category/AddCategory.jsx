import axios from "axios";
import React from "react";

export default function AddCategory() {

  const hendelform = (e) => {
    e.preventDefault();

    const formdata = new FormData(e.target);

    axios
      .post('http://localhost:5000/api/category/create', formdata)
      .then((res) => {
        console.log(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="mx-auto max-w-4xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

        <h2 className="mb-6 text-2xl font-semibold text-gray-900">
          Create a new category
        </h2>

        <form
          onSubmit={hendelform}
          encType="multipart/form-data"
          className="space-y-5"
        >

          <div className="grid gap-5 md:grid-cols-2">

            {/* Category Image */}
            <label className="block md:col-span-2">

              <span className="mb-2 block text-sm font-medium text-gray-900">
                Category Image
              </span>

              <div className="flex items-center gap-4 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4">

                <div className="h-16 w-16 overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
                  <img
                    src="#"
                    alt="file"
                    className="h-full w-full object-cover"
                  />
                </div>

                <input
                  type="file"
                  name="categoryImage"
                  className="block w-full text-sm text-gray-600
                  file:mr-4
                  file:rounded-lg
                  file:border-0
                  file:bg-blue-600
                  file:px-4
                  file:py-2
                  file:text-sm
                  file:font-medium
                  file:text-white
                  hover:file:bg-blue-700"
                />

              </div>
            </label>

            {/* Category Name */}
            <label className="block md:col-span-2">

              <span className="mb-2 block text-sm font-medium text-gray-900">
                Category Name
              </span>

              <input
                type="text"
                name="CategoryName"
                placeholder="Enter category name"
                className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />

            </label>

            {/* Order */}
            <label className="block">

              <span className="mb-2 block text-sm font-medium text-gray-900">
                Order
              </span>

              <input
                type="number"
                min="1"
                name="order"
                className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />

            </label>

            {/* Status */}
            <label className="block">

              <span className="mb-2 block text-sm font-medium text-gray-900">
                Status
              </span>

              <select
                name="status"
                className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>

            </label>

            {/* Slug */}
            <label className="block md:col-span-2">

              <span className="mb-2 block text-sm font-medium text-gray-900">
                Slug
              </span>

              <input
                type="text"
                name="slug"
                placeholder="fashion"
                className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />

            </label>

            {/* Meta Title */}
            <label className="block md:col-span-2">

              <span className="mb-2 block text-sm font-medium text-gray-900">
                Meta Title
              </span>

              <input
                type="text"
                name="MetaTitle"
                placeholder="Enter meta title"
                className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />

            </label>

            {/* Meta Description */}
            <label className="block md:col-span-2">

              <span className="mb-2 block text-sm font-medium text-gray-900">
                Meta Description
              </span>

              <textarea
                rows="3"
                name="MetaDescription"
                placeholder="Enter meta description"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />

            </label>

          </div>

          <div className="flex justify-end gap-3 pt-2">

            <button
              type="button"
              className="h-11 rounded-xl border border-gray-200 bg-white px-6 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="h-11 rounded-xl bg-blue-600 px-6 text-sm font-medium text-white hover:bg-blue-700"
            >
              Save Category
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}
