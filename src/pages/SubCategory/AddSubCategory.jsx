import React from "react";

export default function AddSubCategory() {
  return (
    <div className="mx-auto max-w-5xl bg-white">
      
      {/* Page Title */}
      <h1 className="mb-6 text-[2.1rem] font-semibold tracking-[-0.04em] text-gray-900">
        Add Sub Category
      </h1>

      {/* Main Card */}
      <div className="rounded-[20px] border border-gray-200 bg-gray-50 p-6 shadow-sm">
        
        <h2 className="mb-6 text-[2rem] font-semibold tracking-[-0.04em] text-gray-900">
          Create a new sub category
        </h2>

        <form className="space-y-6">
          
          <div className="grid gap-5 md:grid-cols-2">

            {/* Sub Category Image */}
            <label className="block md:col-span-2">
              <span className="mb-2 block text-base font-medium text-gray-900">
                Sub Category Image
              </span>

              <div className="flex items-center gap-4 rounded-xl border border-dashed border-gray-300 bg-white p-4">
                
                <div className="h-20 w-20 overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80"
                    alt="Sub category preview"
                    className="h-full w-full object-cover"
                  />
                </div>

                <input
                  type="file"
                  accept="image/*"
                  className="block w-full text-sm text-gray-700
                  file:mr-4 file:rounded-lg file:border-0
                  file:bg-blue-600 file:px-4 file:py-2
                  file:text-sm file:font-medium file:text-white
                  hover:file:bg-blue-700"
                />
              </div>
            </label>

            {/* Sub Category Name */}
            <label className="block md:col-span-2">
              <span className="mb-2 block text-base font-medium text-gray-900">
                Sub Category Name
              </span>

              <input
                type="text"
                placeholder="Enter sub category name"
                defaultValue="Women’s Shoes"
                className="h-14 w-full rounded-xl border border-gray-200 bg-white px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </label>

            {/* Parent Category */}
            <label className="block">
              <span className="mb-2 block text-base font-medium text-gray-900">
                Parent Category
              </span>

              <select
                defaultValue="Fashion"
                className="h-14 w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-10 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="Fashion">Fashion</option>
                <option value="Accessories">Accessories</option>
                <option value="Home Decor">Home Decor</option>
                <option value="Electronics">Electronics</option>
              </select>
            </label>

            {/* Order */}
            <label className="block">
              <span className="mb-2 block text-base font-medium text-gray-900">
                Order
              </span>

              <input
                type="number"
                min="1"
                defaultValue="1"
                className="h-14 w-full rounded-xl border border-gray-200 bg-white px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </label>

            {/* Status */}
            <label className="block">
              <span className="mb-2 block text-base font-medium text-gray-900">
                Status
              </span>

              <select
                defaultValue="active"
                className="h-14 w-full  rounded-xl border border-gray-200 bg-white px-4 pr-10 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 appearance-none "
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </label>

            {/* Slug */}
            <label className="block md:col-span-2">
              <span className="mb-2 block text-base font-medium text-gray-900">
                Slug
              </span>

              <input
                type="text"
                placeholder="womens-shoes"
                defaultValue="womens-shoes"
                className="h-14 w-full rounded-xl border border-gray-200 bg-white px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </label>

            {/* Meta Title */}
            <label className="block md:col-span-2">
              <span className="mb-2 block text-base font-medium text-gray-900">
                Meta Title
              </span>

              <input
                type="text"
                placeholder="Enter meta title"
                defaultValue="Women’s Shoes Collection"
                className="h-14 w-full rounded-xl border border-gray-200 bg-white px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </label>

            {/* Meta Description */}
            <label className="block md:col-span-2">
              <span className="mb-2 block text-base font-medium text-gray-900">
                Meta Description
              </span>

              <textarea
                rows="4"
                placeholder="Enter meta description"
                defaultValue="Premium women’s shoes for comfort, style, and everyday confidence."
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
              Save Sub Category
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}