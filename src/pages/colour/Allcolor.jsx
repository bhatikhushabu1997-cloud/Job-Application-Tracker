import React, { useEffect, useState } from "react";
import axios from "axios";
import ResponsivePagination from "react-responsive-pagination";
import "react-responsive-pagination/themes/classic.css";
import { useNavigate } from "react-router-dom";

export default function Allcolor() {
  const [colors, setColors] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const navigate = useNavigate();
  // GET API
  const fetchColors = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/color/view"
      );
      console.log("API Response:", response.data);
      setColors(response.data.data);
    } catch (error) {
      console.log("Error fetching colors:", error);
    }
  };

  // DELETE API
  const deletcolor = async (id) => {
    try {
      const res = await axios.delete(
        `http://localhost:5000/api/color/delete/${id}`
      );
      console.log("Delete Response:", res.data);
      alert("Color Deleted Successfully");
      fetchColors();
    } catch (error) {
      console.log(
        "Delete Error:",
        error.response?.data || error
      );
    }
  };

  // EDIT API
  const editColor = async (id) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/color/single/${id}`
      );
      console.log("Single Color Response:", res.data);
      // Single color ka data AddColor page par bhejna
      navigate("/Addcolor", {
        state: {
          color: res.data.data,
        },
      });
    } catch (error) {
      console.log(
        "Single Color Error:",
        error.response?.data || error
      );
    }
  };
  // PAGE LOAD
  useEffect(() => {
    fetchColors();
  }, []);

  // PAGINATION
  const totalPages = Math.ceil(colors.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentColors = colors.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <>
      <div className="p-6">
        {/* Page Heading */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            View Color
          </h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
            <span>Home</span>
            <span>/</span>
            <span className="font-medium text-gray-800">
              View Color
            </span>
          </div>
        </div>
        {/* Table Card */}
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
          {/* Card Heading */}
          <div className="border-b border-gray-200 px-5 py-4">
            <h2 className="text-lg font-semibold text-gray-800">
              View Color
            </h2>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Table Head */}
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                    S.No
                  </th>
                  <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                    Color Name
                  </th>
                  <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                    Color
                  </th>
                  <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                    Order
                  </th>
                  <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                    Action
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody>
                {currentColors.length > 0 ? (
                  currentColors.map((v, i) => (
                    <tr
                      key={v._id}
                      className="border-b border-gray-200 hover:bg-gray-50"
                    >
                      {/* S.No */}
                      <td className="px-5 py-4 text-sm text-gray-600">
                        {startIndex + i + 1}
                      </td>
                      {/* Color Name */}
                      <td className="px-5 py-4 text-sm font-medium text-gray-800">
                        {v.colorName}
                      </td>
                      {/* Color */}
                      <td className="px-5 py-4">
                        <div
                          className="h-8 w-8 rounded-full border border-gray-300"
                          style={{
                            backgroundColor: v.colorcode,
                          }}
                        ></div>
                      </td>
                      {/* Order */}
                      <td className="px-5 py-4 text-sm text-gray-600">
                        {v.order}
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">

                        {v.status ? (
                          <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                            Active
                          </span>
                        ) : (
                          <span className="inline-flex rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
                            Inactive
                          </span>
                        )}
                      </td>

                      {/* Action */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          {/* Edit */}
                          <button
                            type="button"
                            className="rounded-md border border-blue-200 px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50"
                            onClick={() => editColor(v._id)}
                          >
                            Edit
                          </button>

                          {/* Delete */}
                          <button
                            type="button"
                            className="rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
                            onClick={() => deletcolor(v._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-5 py-8 text-center text-sm text-gray-500"
                    >
                      No Color Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="border-t border-gray-200 px-5 py-4">
              <ResponsivePagination
                current={currentPage}
                total={totalPages}
                onPageChange={setCurrentPage}
              />

            </div>

          )}

        </div>

      </div>
    </>
  );
}
