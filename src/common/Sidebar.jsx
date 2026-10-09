import React, { useState } from "react";

import {
  FaThLarge,
  FaPalette,
  FaCube,
  FaFolder,
  FaLayerGroup,
  FaBoxOpen,
  FaStar,
  FaGlobe,
  FaQuestionCircle,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

import { Link } from "react-router-dom";

export default function Sidebar() {
  const [openMenu, setOpenMenu] = useState("");

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? "" : menu);
  };

  return (
    <aside className="w-[290px] min-h-screen bg-white border-r border-gray-200 sticky top-0 h-screen">

      {/* Logo */}
      <div className="h-[110px] flex items-center justify-center border-b border-gray-100">
        <div className="text-center">

          <div className="flex justify-center mb-1">
            <div className="text-4xl font-black text-[#103968]">
              🛒
            </div>
          </div>

          <h1 className="text-[18px] font-bold text-[#f15b40]">
            E-COMMERCE
          </h1>

        </div>
      </div>

      {/* Menu */}
      <div className="px-5 py-7 overflow-y-auto h-[calc(100vh-110px)]">

        <p className="text-[12px] text-gray-400 uppercase mb-4">
          Menu
        </p>

        {/* Dashboard */}
        <Link
          to="/"
          className="flex items-center justify-between px-4 py-3 rounded-lg mb-2 bg-[#edf3ff] text-[#465fff]"
        >
          <div className="flex items-center gap-3">
            <FaThLarge className="text-lg" />

            <span className="text-base ">
              Dashboard
            </span>
          </div>
        </Link>


         {/* COLOR  */}
        <div className="mb-1">

          <div
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg ${
              openMenu === "Color"
                ? "bg-[#edf3ff] text-base"
                : "text-base"
            }`}
          >

            <div className="flex items-center gap-3">
              <span className="text-gray-500">
                <FaPalette />
              </span>

              <span className="text-base ">
                Color
              </span>
            </div>

            <button
              onClick={() => toggleMenu("Color")}
              className="p-2 cursor-pointer text-gray-500 hover:text-base "
            >
              {openMenu === "Color" ? (
                <FaChevronUp className="text-base" />
              ) : (
                <FaChevronDown className="text-base" />
              )}
            </button>

          </div>


          {openMenu === "Color" && (
            <div className="ml-8 mb-1">

              <Link
                to="/Allcolor"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base"
              >
                All Color
              </Link>

              <Link
                to="/Addcolor"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base "
              >
                Add Color
              </Link>

            </div>
          )}

        </div>


        {/* MATERIAL */}
        <div className="mb-1">

          <div
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg ${
              openMenu === "Material"
                ? "bg-[#edf3ff] text-base "
                : "text-base "
            }`}
          >

            <div className="flex items-center gap-3">
              <span className="text-gray-500">
                <FaCube />
              </span>

              <span className="text-base font-medium">
                Material
              </span>
            </div>

            <button
              onClick={() => toggleMenu("Material")}
              className="p-2 cursor-pointer text-gray-500 hover:text-base"
            >
              {openMenu === "Material" ? (
                <FaChevronUp className="text-base" />
              ) : (
                <FaChevronDown className="text-base" />
              )}
            </button>

          </div>


          {openMenu === "Material" && (
            <div className="ml-8 mb-1">

              <Link
                to="/Allmaterial"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base "
              >
                All Material
              </Link>

              <Link
                to="/Addmaterial"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base "
              >
                Add Material
              </Link>

            </div>
          )}

        </div>


        {/* CATEGORY */}
        <div className="mb-1">

          <div
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg ${
              openMenu === "Category"
                ? "bg-[#edf3ff] text-base"
                : "text-base"
            }`}
          >

            <div className="flex items-center gap-3">
              <span className="text-gray-500">
                <FaFolder />
              </span>

              <span className="text-base ">
                Category
              </span>
            </div>

            <button
              onClick={() => toggleMenu("Category")}
              className="p-2 cursor-pointer text-gray-500 hover:text-base "
            >
              {openMenu === "Category" ? (
                <FaChevronUp className="text-base" />
              ) : (
                <FaChevronDown className="text-base" />
              )}
            </button>

          </div>


          {openMenu === "Category" && (
            <div className="ml-8 mb-1">

              <Link
                to="/Allcategory"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base "
              >
                All Category
              </Link>

              <Link
                to="/Addcategory"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base "
              >
                Add Category
              </Link>

            </div>
          )}

        </div>


        {/* SUB CATEGORY */}
        <div className="mb-1">

          <div
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg ${
              openMenu === "Sub Category"
                ? "bg-[#edf3ff] text-base"
                : "text-base "
            }`}
          >

            <div className="flex items-center gap-3">
              <span className="text-gray-500">
                <FaLayerGroup />
              </span>

              <span className="text-base">
                Sub Category
              </span>
            </div>

            <button
              onClick={() => toggleMenu("Sub Category")}
              className="p-2 cursor-pointer text-gray-500 hover:text-base "
            >
              {openMenu === "Sub Category" ? (
                <FaChevronUp className="text-base" />
              ) : (
                <FaChevronDown className="text-base" />
              )}
            </button>

          </div>


          {openMenu === "Sub Category" && (
            <div className="ml-8 mb-1">

              <Link
                to="/Allsubcategory"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base "
              >
                All Sub Category
              </Link>

              <Link
                to="/Addsubcategory"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base "
              >
                Add Sub Category
              </Link>

            </div>
          )}

        </div>


         {/* PRODUCT */}
        <div className="mb-1">

          <div
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg ${
              openMenu === "Product"
                ? "bg-[#edf3ff] text-base "
                : "text-base"
            }`}
          >

            <div className="flex items-center gap-3">
              <span className="text-gray-500">
                <FaBoxOpen />
              </span>

              <span className="text-base ">
                Product
              </span>
            </div>

            <button
              onClick={() => toggleMenu("Product")}
              className="p-2 cursor-pointer text-gray-500 hover:text-base "
            >
              {openMenu === "Product" ? (
                <FaChevronUp className="text-base" />
              ) : (
                <FaChevronDown className="text-base" />
              )}
            </button>

          </div>


          {openMenu === "Product" && (
            <div className="ml-7 mb-1">

              <Link
                to="/Allproduct"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base "
              >
                All Product
              </Link>

              <Link
                to="/Addproduct"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base "
              >
                Add Product
              </Link>

            </div>
          )}

        </div>


        {/* TESTIMONIAL */}
        <div className="mb-1">

          <div
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg ${
              openMenu === "Testimonial"
                ? "bg-[#edf3ff] text-base "
                : "text-base "
            }`}
          >

            <div className="flex items-center gap-3">
              <span className="text-gray-500">
                <FaStar />
              </span>

              <span className="text-base font-medium">
                Testimonial
              </span>
            </div>

            <button
              onClick={() => toggleMenu("Testimonial")}
              className="p-2 cursor-pointer text-gray-500 hover:text-base "
            >
              {openMenu === "Testimonial" ? (
                <FaChevronUp className="text-xs" />
              ) : (
                <FaChevronDown className="text-xs" />
              )}
            </button>

          </div>


          {openMenu === "Testimonial" && (
            <div className="ml-8 mb-1">

              <Link
                to="/Alltestimonial"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base "
              >
                All Testimonial
              </Link>

              <Link
                to="/Addtestimonial"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base "
              >
                Add Testimonial
              </Link>

            </div>
          )}

        </div>


        {/* COUNTRY */}
        <div className="mb-1">

          <div
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg ${
              openMenu === "Country"
                ? "bg-[#edf3ff] text-base "
                : "text-base "
            }`}
          >

            <div className="flex items-center gap-3">
              <span className="text-gray-500">
                <FaGlobe />
              </span>

              <span className="text-base ">
                Country
              </span>
            </div>

            <button
              onClick={() => toggleMenu("Country")}
              className="p-2 cursor-pointer text-gray-500 hover:text-base "
            >
              {openMenu === "Country" ? (
                <FaChevronUp className="text-base" />
              ) : (
                <FaChevronDown className="text-base" />
              )}
            </button>

          </div>


          {openMenu === "Country" && (
            <div className="ml-8 mb-1">

              <Link
                to="/Allcountry"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base "
              >
                All Country
              </Link>

              <Link
                to="/Addcountry"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base "
              >
                Add Country
              </Link>

            </div>
          )}

        </div>


        {/* FAQ */}
        <div className="mb-1">

          <div
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg ${
              openMenu === "FAQ"
                ? "bg-[#edf3ff] text-base "
                : "text-base "
            }`}
          >

            <div className="flex items-center gap-3">
              <span className="text-gray-500">
                <FaQuestionCircle />
              </span>

              <span className="text-base ">
                FAQ
              </span>
            </div>

            <button
              onClick={() => toggleMenu("FAQ")}
              className="p-2 cursor-pointer text-gray-500 hover:text-base "
            >
              {openMenu === "FAQ" ? (
                <FaChevronUp className="text-base" />
              ) : (
                <FaChevronDown className="text-base" />
              )}
            </button>

          </div>


          {openMenu === "FAQ" && (
            <div className="ml-6 mb-1">

              <Link
                to="/Allfaq"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base "
              >
                All FAQ
              </Link>

              <Link
                to="/Addfaq"
                className="block px-4 py-2 rounded-md text-base text-gray-500 hover:bg-[#edf3ff] hover:text-base "
              >
                Add FAQ
              </Link>

            </div>
          )}

        </div>

      </div>
    </aside>
  );
}