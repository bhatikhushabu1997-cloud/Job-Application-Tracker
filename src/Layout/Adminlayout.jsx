import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../common/Sidebar";
import Header from "../common/Header";

export default function Adminlayout() {
  return (
    <div className="flex h-screen bg-[#f8f9fb]">

      {/* Sidebar - 20% */}
      <div className="w-[16%] h-screen">
        <Sidebar />
      </div>

      {/* Main - 80% */}
      <div className="w-[84%] h-screen flex flex-col">

        {/* Header */}
        <Header />

        {/* Page */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>

      </div>

    </div>
  );
}