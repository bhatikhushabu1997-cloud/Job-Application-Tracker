import React from "react";

export default function AddProduct() {
  return (
    <div className="min-h-screen bg-white px-4 py-6 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <h1 className="mb-6 text-[2.1rem] font-semibold tracking-[-0.04em] text-gray-900">
          Add Product
        </h1>

        {/* Main Card */}
        <div className="rounded-[24px] border border-gray-200 bg-white p-6 shadow-sm">
          <form className="space-y-8">

            <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">

              {/* ================= LEFT SIDE ================= */}
              <div className="space-y-6">

                {/* Product Image */}
                <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-4">
                  <p className="mb-3 text-sm font-medium text-gray-900">
                    Product Image
                  </p>

                  <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                    <div className="flex h-64 items-center justify-center text-sm text-gray-500">
                      No image selected
                    </div>
                  </div>

                  <input
                    type="file"
                    accept="image/*"
                    className="mt-4 block w-full text-sm text-gray-700 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-blue-700"
                  />
                </div>

                {/* Back Image */}
                <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-4">
                  <p className="mb-3 text-sm font-medium text-gray-900">
                    Back Image
                  </p>

                  <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                    <div className="flex h-48 items-center justify-center text-sm text-gray-500">
                      No image selected
                    </div>
                  </div>

                  <input
                    type="file"
                    accept="image/*"
                    className="mt-4 block w-full text-sm text-gray-700 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-blue-700"
                  />
                </div>

                {/* Multiple Images */}
                <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-4">
                  <p className="mb-3 text-sm font-medium text-gray-900">
                    Multiple Images
                  </p>

                  <div className="grid grid-cols-2 gap-3"></div>

                  <input
                    type="file"
                    accept="image/*"
                    className="mt-4 block w-full text-sm text-gray-700 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-blue-700"
                  />
                </div>

              </div>

              {/* ================= RIGHT SIDE ================= */}
              <div className="space-y-6">

                {/* Product Information */}
                <div className="grid gap-5 md:grid-cols-2">

                  {/* Product Name */}
                  <label className="block md:col-span-2">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      Product Name
                    </span>

                    <input
                      type="text"
                      className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </label>

                  {/* Category */}
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      Category
                    </span>

                    <select className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                      <option>Fashion</option>
                      <option>Electronics</option>
                      <option>Home Decor</option>
                      <option>Accessories</option>
                    </select>
                  </label>

                  {/* Sub Category */}
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      Sub Category
                    </span>

                    <select className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                      <option>Women's Wear</option>
                      <option>Men's Wear</option>
                      <option>Smartphones</option>
                      <option>Home Lighting</option>
                      <option>Handbags</option>
                    </select>
                  </label>

                  {/* Brand */}
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      Brand
                    </span>

                    <input
                      type="text"
                      className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </label>

                  {/* SKU */}
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      SKU
                    </span>

                    <input
                      type="text"
                      className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </label>

                  {/* Price */}
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      Price
                    </span>

                    <input
                      type="number"
                      step="0.01"
                      className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </label>

                  {/* Sale Price */}
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      Sale Price
                    </span>

                    <input
                      type="number"
                      step="0.01"
                      className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </label>

                  {/* Quantity */}
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      Quantity
                    </span>

                    <input
                      type="number"
                      className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </label>

                  {/* Size */}
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      Size
                    </span>

                    <select className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                      <option>XS</option>
                      <option>S</option>
                      <option>M</option>
                      <option>L</option>
                      <option>XL</option>
                      <option>XXL</option>
                      <option>One Size</option>
                    </select>
                  </label>

                  {/* Material */}
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      Material
                    </span>

                    <select className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                      <option>Cotton</option>
                      <option>Leather</option>
                      <option>Denim</option>
                      <option>Silk</option>
                      <option>Metal</option>
                      <option>Plastic</option>
                      <option>Wool</option>
                    </select>
                  </label>

                  {/* Stock Status */}
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      Stock Status
                    </span>

                    <select className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                      <option>In Stock</option>
                      <option>Out of Stock</option>
                      <option>Low Stock</option>
                    </select>
                  </label>

                  {/* Status */}
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      Status
                    </span>

                    <select className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                      <option>Published</option>
                      <option>Draft</option>
                      <option>Archived</option>
                    </select>
                  </label>

                  {/* Tags */}
                  <label className="block md:col-span-2">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      Tags
                    </span>

                    <input
                      type="text"
                      className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </label>

                </div>

                {/* Description Editor */}
                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">

                  <div className="mb-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100"
                    >
                      B
                    </button>

                    <button
                      type="button"
                      className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100"
                    >
                      I
                    </button>

                    <button
                      type="button"
                      className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100"
                    >
                      U
                    </button>

                    <button
                      type="button"
                      className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100"
                    >
                      • List
                    </button>

                    <button
                      type="button"
                      className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100"
                    >
                      1. List
                    </button>
                  </div>

                  <div
                    contentEditable
                    className="min-h-[220px] rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  ></div>

                </div>

                {/* SEO Section */}
                <div className="grid gap-5 md:grid-cols-2">

                  {/* Slug */}
                  <label className="block md:col-span-2">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      Slug
                    </span>

                    <input
                      type="text"
                      className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </label>

                  {/* Meta Tag */}
                  <label className="block md:col-span-2">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      Meta Tag
                    </span>

                    <input
                      type="text"
                      className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </label>

                  {/* Meta Description */}
                  <label className="block md:col-span-2">
                    <span className="mb-2 block text-sm font-medium text-gray-900">
                      Meta Description
                    </span>

                    <textarea
                      rows="4"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    ></textarea>
                  </label>

                </div>

              </div>
            </div>

            {/* Save Button */}
            <div className="flex items-center justify-end gap-4 pt-2">
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Save Product
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
