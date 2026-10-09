import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AllFAQ() {
  const [faqs, setFaqs] = useState([]);

  const navigate = useNavigate();

  // GET API
  const fetchFAQs = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/Faq/view"
      );

      console.log("FAQ API Response:", response.data);

      setFaqs(
        Array.isArray(response.data.data)
          ? response.data.data
          : []
      );
    } catch (error) {
      console.log(
        "Error fetching FAQs:",
        error.response?.data || error
      );
    }
  };

  // DELETE API
  const deleteFAQ = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this FAQ?"
    );

    if (!confirmDelete) return;

    try {
      const response = await axios.delete(
        `http://localhost:5000/api/Faq/delete/${id}`
      );

      console.log("Delete Response:", response.data);

      alert("FAQ Deleted Successfully");

      fetchFAQs();
    } catch (error) {
      console.log(
        "Delete Error:",
        error.response?.data || error
      );

      alert("FAQ Delete Failed");
    }
  };

  // EDIT API - SINGLE DATA
  const editFAQ = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/Faq/singledata/${id}`
      );

      console.log("Single FAQ Response:", response.data);

      // Single FAQ data AddFAQ page par bhejna
      navigate("/AddFAQ", {
        state: {
          faq: response.data.data,
        },
      });
    } catch (error) {
      console.log(
        "Single FAQ Error:",
        error.response?.data || error
      );

      alert("FAQ Data Fetch Failed");
    }
  };

  // PAGE LOAD PAR GET API
  useEffect(() => {
    fetchFAQs();
  }, []);

  return (
    <>
      <div className="p-6">
        {/* Page Heading */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            View FAQ
          </h1>

          <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
            <span>Home</span>
            <span>/</span>
            <span className="font-medium text-gray-800">
              View FAQ
            </span>
          </div>
        </div>

        {/* Table Card */}
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
          {/* Card Heading */}
          <div className="border-b border-gray-200 px-5 py-4">
            <h2 className="text-lg font-semibold text-gray-800">
              View FAQ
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
                    Question
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                    Answer
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                    Category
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
                {faqs.length > 0 ? (
                  faqs.map((v, i) => (
                    <tr
                      key={v._id}
                      className="border-b border-gray-200 hover:bg-gray-50"
                    >
                      {/* S.No */}
                      <td className="px-5 py-4 text-sm text-gray-600">
                        {i + 1}
                      </td>

                      {/* Question */}
                      <td className="px-5 py-4 text-sm font-medium text-gray-800">
                        {v.question}
                      </td>

                      {/* Answer */}
                      <td className="px-5 py-4 text-sm text-gray-600">
                        <div className="max-w-md whitespace-normal">
                          {v.answer}
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-5 py-4 text-sm text-gray-600">
                        {v.category}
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
                            onClick={() => editFAQ(v._id)}
                          >
                            Edit
                          </button>

                          {/* Delete */}
                          <button
                            type="button"
                            className="rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
                            onClick={() => deleteFAQ(v._id)}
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
                      colSpan="7"
                      className="px-5 py-8 text-center text-sm text-gray-500"
                    >
                      No FAQ Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
