import React from 'react'

export default function AllSubCategory() {
  return (
    <>
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

      <div className="overflow-hidden rounded-xl border border-gray-200">

        <table className="min-w-full divide-y divide-gray-200">

          {/* Table Head */}
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Image
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Sub Category
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Parent Category
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Slug
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Status
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Meta Title
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Action
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-gray-200 bg-white">

            {/* Row 1 */}
            <tr className="hover:bg-gray-50">

              <td className="px-4 py-3">
                <img
                  src="#"
                  alt="img"
                  className="h-12 w-12 rounded-lg object-cover"
                />
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Women's Shoes
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Fashion
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                womens-shoes
              </td>

              <td className="px-4 py-3">
                <span className="inline-flex rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-600">
                  Active
                </span>
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Women's Shoes Collection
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

            {/* Row 2 */}
            <tr className="hover:bg-gray-50">

              <td className="px-4 py-3">
                <img
                  src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80"
                  alt="Handbags"
                  className="h-12 w-12 rounded-lg object-cover"
                />
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Handbags
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Accessories
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                handbags
              </td>

              <td className="px-4 py-3">
                <span className="inline-flex rounded-full bg-yellow-50 px-2.5 py-1 text-xs font-medium text-yellow-600">
                  Inactive
                </span>
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Luxury Handbags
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

            {/* Row 3 */}
            <tr className="hover:bg-gray-50">

              <td className="px-4 py-3">
                <img
                  src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80"
                  alt="Wall Art"
                  className="h-12 w-12 rounded-lg object-cover"
                />
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Wall Art
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Home Decor
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                wall-art
              </td>

              <td className="px-4 py-3">
                <span className="inline-flex rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-600">
                  Active
                </span>
              </td>

              <td className="px-4 py-3 text-sm text-gray-700">
                Modern Wall Art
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
