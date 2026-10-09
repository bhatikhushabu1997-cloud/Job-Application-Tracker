import React from 'react'

export default function AllProduct() {
  return (
    <>
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

      <div className="overflow-x-auto rounded-xl border border-gray-200">

        <table className="min-w-full divide-y divide-gray-200">

          {/* Table Header */}
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Image
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Product
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Category
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Sub Category
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Size
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Material
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Price
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Stock
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Status
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Action
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-gray-200 bg-white">

            {/* Product 1 */}
            <tr className="hover:bg-gray-50">

              <td className="px-4 py-3">
                <img
                  src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=300&q=80"
                  alt="Luxury Leather Backpack"
                  className="h-12 w-12 rounded-lg object-cover"
                />
              </td>

              <td className="px-4 py-3">
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    Luxury Leather Backpack
                  </div>

                  <div className="text-xs text-gray-500">
                    luxury-leather-backpack
                  </div>
                </div>
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Fashion
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Handbags
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                M
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Leather
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                $89.99
              </td>

              <td className="px-4 py-3 text-sm text-green-600">
                In Stock
              </td>

              <td className="px-4 py-3">
                <span className="inline-flex rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-600">
                  Published
                </span>
              </td>

              <td className="px-4 py-3">
                <div className="flex items-center gap-2">

                  <button
                    type="button"
                    className="rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-100"
                  >
                    Delete
                  </button>

                </div>
              </td>

            </tr>

            {/* Product 2 */}
            <tr className="hover:bg-gray-50">

              <td className="px-4 py-3">
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=300&q=80"
                  alt="Running Shoe Pro"
                  className="h-12 w-12 rounded-lg object-cover"
                />
              </td>

              <td className="px-4 py-3">
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    Running Shoe Pro
                  </div>

                  <div className="text-xs text-gray-500">
                    running-shoe-pro
                  </div>
                </div>
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Fashion
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Women's Wear
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                L
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Cotton
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                $129.99
              </td>

              <td className="px-4 py-3 text-sm text-orange-500">
                Low Stock
              </td>

              <td className="px-4 py-3">
                <span className="inline-flex rounded-full bg-orange-50 px-2.5 py-1 text-xs font-medium text-orange-600">
                  Draft
                </span>
              </td>

              <td className="px-4 py-3">
                <div className="flex items-center gap-2">

                  <button
                    type="button"
                    className="rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-100"
                  >
                    Delete
                  </button>

                </div>
              </td>

            </tr>

            {/* Product 3 */}
            <tr className="hover:bg-gray-50">

              <td className="px-4 py-3">
                <img
                  src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=300&q=80"
                  alt="Smart Desk Lamp"
                  className="h-12 w-12 rounded-lg object-cover"
                />
              </td>

              <td className="px-4 py-3">
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    Smart Desk Lamp
                  </div>

                  <div className="text-xs text-gray-500">
                    smart-desk-lamp
                  </div>
                </div>
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Home Decor
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Home Lighting
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                One Size
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Metal
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                $49.99
              </td>

              <td className="px-4 py-3 text-sm text-red-500">
                Out of Stock
              </td>

              <td className="px-4 py-3">
                <span className="inline-flex rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                  Archived
                </span>
              </td>

              <td className="px-4 py-3">
                <div className="flex items-center gap-2">

                  <button
                    type="button"
                    className="rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-100"
                  >
                    Delete
                  </button>

                </div>
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
    
    </>
  )
}
