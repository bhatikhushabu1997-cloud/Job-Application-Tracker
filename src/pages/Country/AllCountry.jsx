import React, { useEffect, useState } from "react";
import axios from "axios";
import ResponsivePagination from "react-responsive-pagination";
import "react-responsive-pagination/themes/classic.css";
import { useNavigate } from "react-router-dom";

export default function AllCountry() {
  const [countries, setCountries] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const itemsPerPage = 5;
  const navigate = useNavigate();

  // GET API: All Countries
  const fetchCountries = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "http://localhost:5000/api/country/view"
      );

      console.log("Country API Response:", response.data);

      // API response mein data array hona chahiye
      const result = response.data.data;

      setCountries(Array.isArray(result) ? result : []);
    } catch (error) {
      console.log(
        "Fetch Country Error:",
        error.response?.data || error
      );

      setCountries([]);
    } finally {
      setLoading(false);
    }
  };

  // DELETE API
  const deleteCountry = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this country?"
    );

    if (!confirmDelete) return;

    try {
      const response = await axios.delete(
        `http://localhost:5000/api/country/delete/${id}`
      );

      console.log("Delete Response:", response.data);

      alert("Country Deleted Successfully");

      // Delete ke baad list refresh
      await fetchCountries();

      // Agar last page se item delete ho gaya ho
      const remainingItems = countries.length - 1;
      const lastPage = Math.max(
        1,
        Math.ceil(remainingItems / itemsPerPage)
      );

      if (currentPage > lastPage) {
        setCurrentPage(lastPage);
      }
    } catch (error) {
      console.log(
        "Delete Country Error:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.msg ||
          "Country Delete Failed"
      );
    }
  };

  // SINGLE COUNTRY API + EDIT
  const editCountry = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/country/singledata/${id}`
      );

      console.log("Single Country Response:", response.data);

      if (
        response.data._status === false ||
        !response.data.data
      ) {
        alert("Country Data Not Found");
        return;
      }

      // Existing country data AddCountry page par bhejein
      navigate("/AddCountry", {
        state: {
          country: response.data.data,
        },
      });
    } catch (error) {
      console.log(
        "Single Country Error:",
        error.response?.data || error
      );

      alert("Unable to fetch country details");
    }
  };

  // PAGE LOAD
  useEffect(() => {
    fetchCountries();
  }, []);

  // PAGINATION
  const totalPages = Math.ceil(
    countries.length / itemsPerPage
  );

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentCountries = countries.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Total active countries
  const activeCountries = countries.filter(
    (country) =>
      country.status === true ||
      country.status === "true" ||
      country.status === 1
  ).length;

  return (
    <main className="mx-auto max-w-7xl p-4 md:p-6">

      {/* Page Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            View Country
          </h1>

          <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
            <span>Home</span>
            <span>/</span>
            <span className="font-medium text-gray-800">
              View Country
            </span>
          </div>
        </div>

        {/* Add Country Button */}
        <button
          type="button"
          onClick={() => navigate("/AddCountry")}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Add Country
        </button>
      </div>

      {/* Country Summary */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div>
          <div className="text-sm text-gray-500">
            Total Countries
          </div>

          <div className="text-2xl font-semibold text-gray-900">
            {countries.length}
          </div>
        </div>

        <div className="rounded-full bg-green-50 px-3 py-1.5 text-sm font-medium text-green-600">
          Active: {activeCountries}
        </div>
      </div>

      {/* Country Table Card */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

        {/* Card Heading */}
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Country List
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
                  Country
                </th>

                <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                  Code
                </th>

                <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                  Region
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
              {loading ? (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-8 text-center text-sm text-gray-500"
                  >
                    Loading Countries...
                  </td>
                </tr>
              ) : currentCountries.length > 0 ? (
                currentCountries.map((v, i) => (
                  <tr
                    key={v._id}
                    className="border-b border-gray-200 hover:bg-gray-50"
                  >
                    {/* S.No */}
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {startIndex + i + 1}
                    </td>

                    {/* Country Name */}
                    <td className="px-5 py-4 text-sm font-medium text-gray-800">
                      {v.countryName ??
                        v.CountryName ??
                        v.countryname ??
                        "-"}
                    </td>

                    {/* Country Code */}
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {v.countryCode ??
                        v.CountryCode ??
                        v.code ??
                        v.Code ??
                        "-"}
                    </td>

                    {/* Region */}
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {v.region ?? v.Region ?? "-"}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      {v.status === true ||
                      v.status === "true" ||
                      v.status === 1 ? (
                        <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
                          Inactive
                        </span>
                      )}
                    </td>

                    {/* Action Buttons */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">

                        {/* Edit */}
                        <button
                          type="button"
                          onClick={() => editCountry(v._id)}
                          className="rounded-md border border-blue-200 px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50"
                        >
                          Edit
                        </button>

                        {/* Delete */}
                        <button
                          type="button"
                          onClick={() => deleteCountry(v._id)}
                          className="rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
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
                    No Country Found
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
    </main>
  );
}
