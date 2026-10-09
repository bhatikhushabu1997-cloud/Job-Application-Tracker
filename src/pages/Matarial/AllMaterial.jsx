import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AllMaterial() {
  const [materials, setMaterials] = useState([]);
  // GET API
  const fetchMaterials = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/meterial/view"
      );
      console.log("API Response:", response.data);
      setMaterials(response.data.data);
    } catch (error) {
      console.log("Error fetching materials:", error);
    }
  };

  // DELETE API
  const deleteMaterial = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/meterial/delete/${id}`);
      console.log("Delete Response:", res.data);
      alert("Material Deleted Successfully");
      fetchMaterials();
    } catch (error) {
      console.log(
        "Delete Error:",
        error.response?.data || error
      );
    }
  };

  // UPDATE API
  const updateMaterial = async (id) => {
    const name = prompt("Enter Material Name:");
    const order = prompt("Enter Order:");
    const status = prompt("Enter Status: active / inactive");

    if (!name || !order || !status) {
      return;
    }

    // active = true
    // inactive = false
    const data = {
      MaterialName: name,
      Order: Number(order),
      status: status.toLowerCase() === "active"
    };
    console.log("Update Data:", data);
    
    try {
      const res = await axios.put(
        `http://localhost:5000/api/meterial/update/${id}`,
        data
      );

      console.log("Update Response:", res.data);
      alert("Material Updated Successfully");
      fetchMaterials();
    } 
    catch(error){
      console.log(
        "Update Error:",
        error.response?.data || error
      );
    }
  };

  // PAGE LOAD PAR GET API
  useEffect(() => {
    fetchMaterials();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        {/* Heading */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            All Material
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View and manage all materials
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  S.No
                </th>

                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Material Name
                </th>

                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Order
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
              {materials.length > 0 ? (
                materials.map((v, i) => (
                  <tr
                    key={v._id}
                    className="hover:bg-gray-50"
                  >

                    {/* S.No */}
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {i + 1}
                    </td>

                    {/* Material Name */}
                    <td className="px-4 py-3 text-sm font-medium text-gray-800">
                      {v.MaterialName}
                    </td>

                    {/* Order */}
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {v.Order}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3">
                      {v.status ? (
                        <span className="inline-flex rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-600">
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-600">
                          Inactive
                        </span>
                      )}
                    </td>

                    {/* Action */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {/* Edit */}
                        <button
                          type="button"
                          onClick={() => updateMaterial(v._id)}
                          className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
                        >
                          Edit
                        </button>

                        {/* Delete */}
                        <button
                          type="button"
                          onClick={() => deleteMaterial(v._id)}
                          className="rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-100"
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
                    colSpan="5"
                    className="px-4 py-8 text-center text-sm text-gray-500"
                  >
                    No Material Found
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
