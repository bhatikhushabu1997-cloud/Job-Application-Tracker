import React from "react";
import {
  FaBars,
  FaSearch,
  FaMoon,
  FaChevronDown,
} from "react-icons/fa";

export default function Header() {
  return (
    <header className="h-[100px] ml-5 border-b sticky top-0 z-999 border-gray-200 flex items-center justify-between px-6">

      {/* Left */}
      <div className="flex items-center gap-4">

        {/* Menu Button */}
        <button className="w-11 h-15 border border-gray-200 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-50">
          <FaBars className="text-xl" />
        </button>

        {/* Search */}
        <div className="relative w-[600px]  ">

          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />

          <input
            type="text"
            placeholder="searchPlaceholder"
            className="w-full h-15 border border-gray-200 rounded-lg pl-11 pr-16 text-base outline-none focus:border-[#465fff]"
          />

          <span className="absolute right-3 top-1/2 -translate-y-1/2 border h-11 border-gray-200 pt-2 rounded-md px-2 py-1 text-base text-gray-500">
            ⌘ K
          </span>

        </div>

      </div>

      {/* Right */}
      <div className="flex items-center gap-5">

        {/* Moon */}
        <button className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50">
          <FaMoon />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 cursor-pointer">

          <div className="w-10 h-10 rounded-full bg-[#e7eaf0] flex items-center justify-center overflow-hidden">
            <span className="text-lg">
              👨🏻
            </span>
          </div>

          <span className="text-sm font-semibold text-[#172b4d]">
            Musharof
          </span>

          <FaChevronDown className="text-xs text-gray-500" />

        </div>

      </div>

    </header>
  );
}