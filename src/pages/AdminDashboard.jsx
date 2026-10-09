import React from "react";
import {
  FaUsers,
  FaBoxOpen,
  FaArrowUp,
  FaArrowDown,
  FaEllipsisV,
  FaTags,
  FaShoppingCart,
} from "react-icons/fa";

export default function AdminDashboard() {

  const sales = [
    { month: "Jan", value: 150 },
    { month: "Feb", value: 370 },
    { month: "Mar", value: 185 },
    { month: "Apr", value: 285 },
    { month: "May", value: 175 },
    { month: "Jun", value: 185 },
    { month: "Jul", value: 275 },
    { month: "Aug", value: 95 },
    { month: "Sep", value: 200 },
    { month: "Oct", value: 375 },
    { month: "Nov", value: 265 },
    { month: "Dec", value: 95 },
  ];

  return (
    <div className="space-y-6">

      {/* ================= TOP CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Users */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6">

          <div className="w-12 h-12 rounded-xl bg-[#f1f3f6] flex items-center justify-center text-[#1f304b] mb-6">
            <FaUsers className="text-xl" />
          </div>

          <p className="text-sm text-gray-500">
            Users
          </p>

          <div className="flex items-center justify-between mt-2">

            <h2 className="text-3xl font-bold text-[#132238]">
              3,782
            </h2>

            <span className="flex items-center gap-1 bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-semibold">
              <FaArrowUp />
              11.01%
            </span>

          </div>

        </div>


        {/* Products */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6">

          <div className="w-12 h-12 rounded-xl bg-[#f1f3f6] flex items-center justify-center text-[#1f304b] mb-6">
            <FaBoxOpen className="text-xl" />
          </div>

          <p className="text-sm text-gray-500">
            Products
          </p>

          <div className="flex items-center justify-between mt-2">

            <h2 className="text-3xl font-bold text-[#132238]">
              1,245
            </h2>

            <span className="flex items-center gap-1 bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-semibold">
              <FaArrowUp />
              8.25%
            </span>

          </div>

        </div>


        {/* Categories */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6">

          <div className="w-12 h-12 rounded-xl bg-[#f1f3f6] flex items-center justify-center text-[#1f304b] mb-6">
            <FaTags className="text-xl" />
          </div>

          <p className="text-sm text-gray-500">
            Categories
          </p>

          <div className="flex items-center justify-between mt-2">

            <h2 className="text-3xl font-bold text-[#132238]">
              48
            </h2>

            <span className="flex items-center gap-1 bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-semibold">
              <FaArrowUp />
              5.12%
            </span>

          </div>

        </div>


        {/* Orders */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6">

          <div className="w-12 h-12 rounded-xl bg-[#f1f3f6] flex items-center justify-center text-[#1f304b] mb-6">
            <FaShoppingCart className="text-xl" />
          </div>

          <p className="text-sm text-gray-500">
            Orders
          </p>

          <div className="flex items-center justify-between mt-2">

            <h2 className="text-3xl font-bold text-[#132238]">
              5,359
            </h2>

            <span className="flex items-center gap-1 bg-red-50 text-red-500 px-3 py-1 rounded-full text-xs font-semibold">
              <FaArrowDown />
              9.05%
            </span>

          </div>

        </div>

      </div>


      {/* ================= MIDDLE SECTION ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6">

        {/* Monthly Sales */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6">

          <div className="flex justify-between items-center mb-8">

            <h2 className="text-lg font-bold text-[#142238]">
              Monthly Sales
            </h2>

            <FaEllipsisV className="text-gray-400" />

          </div>


          {/* Chart */}
          <div className="h-[260px] flex items-end gap-4 border-b border-gray-100 px-3">

            {sales.map((item) => (

              <div
                key={item.month}
                className="flex-1 h-full flex flex-col justify-end items-center gap-3"
              >

                <div
                  className="w-full max-w-[13px] bg-[#465fff] rounded-t-md"
                  style={{
                    height: `${item.value / 1.6}px`,
                  }}
                ></div>

                <span className="text-xs text-gray-500 mb-[-25px]">
                  {item.month}
                </span>

              </div>

            ))}

          </div>

        </div>


        {/* Monthly Target */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">

          <div className="p-6">

            <div className="flex items-start justify-between">

              <div>

                <h2 className="text-lg font-bold text-[#142238]">
                  Monthly Target
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Target you've set for each month
                </p>

              </div>

              <FaEllipsisV className="text-gray-400" />

            </div>


            {/* Circle */}
            <div className="flex justify-center py-7">

              <div className="relative w-64 h-32 overflow-hidden">

                <div
                  className="absolute w-64 h-64 rounded-full border-[11px] border-[#e7ebf0] border-b-transparent"
                ></div>

                <div
                  className="absolute w-64 h-64 rounded-full border-[11px] border-[#465fff] border-r-transparent border-b-transparent rotate-[-35deg]"
                ></div>

                <div className="absolute inset-0 flex items-end justify-center pb-5">

                  <div className="text-center">

                    <h2 className="text-3xl font-bold text-[#142238]">
                      75.55%
                    </h2>

                    <span className="inline-block mt-2 px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-bold">
                      +10%
                    </span>

                  </div>

                </div>

              </div>

            </div>


            <p className="text-center text-sm text-gray-500 leading-6">
              You earn $3287 today, it's higher than last month.
              <br />
              Keep up your good work!
            </p>

          </div>


          {/* Bottom */}
          <div className="grid grid-cols-3 bg-[#f8f9fb] border-t border-gray-100">

            <div className="text-center py-5 border-r border-gray-200">

              <p className="text-sm text-gray-500">
                Target
              </p>

              <h3 className="font-bold text-lg mt-1">
                $20K
              </h3>

            </div>


            <div className="text-center py-5 border-r border-gray-200">

              <p className="text-sm text-gray-500">
                Revenue
              </p>

              <h3 className="font-bold text-lg mt-1">
                $20K
              </h3>

            </div>


            <div className="text-center py-5">

              <p className="text-sm text-gray-500">
                Today
              </p>

              <h3 className="font-bold text-lg mt-1">
                $20K
              </h3>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}