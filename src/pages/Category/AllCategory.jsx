import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Category() {
  const [category, setCategory] = useState([]);

  // GET CATEGORY VIEW API
  const categoryFetch = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/category/view"
      );
      setCategory(res.data.data);
    } catch (error) {
      console.log("Category Fetch Error:", error);
    }
  };

  // API call
  useEffect(() => {
    categoryFetch();
  }, []);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">
          All Category
        </h2>

        <button
          className="rounded-md bg-black px-4 py-2 text-sm text-white"
        >
          Add Category
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Image
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Category Name
              </th>

              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                Order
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

          <tbody className="divide-y divide-gray-200 bg-white">
            {category.map((v, i) => (
              <tr key={i._id}>

                {/* Image */}
                <td className="px-4 py-3">
                  {v.categoryImage ? (
                    <img
                      src={`http://localhost:5000/uploads/category/${v.categoryImage}`}
                      alt={v.CategoryName}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 text-xs text-gray-400">
                      No Image
                    </div>
                  )}
                </td>

                {/* Category Name */}
                <td className="px-4 py-3 text-sm text-gray-700">
                  {v.CategoryName}
                </td>

                {/* Order */}
                <td className="px-4 py-3 text-sm text-gray-700">
                  {v.order}
                </td>

                {/* Status */}
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                      v.status === true || v.status === "active"
                        ? "bg-green-50 text-green-600"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {v.status === true || v.status === "active"
                      ? "Active"
                      : "Inactive"}
                  </span>

                </td>
                {/* Meta Title */}
                <td className="px-4 py-3 text-sm text-gray-700">
                  {v.MetaTitle}
                </td>

                {/* Action */}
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
            ))}

          </tbody>
        </table>
      </div>
    </div>
  );
}