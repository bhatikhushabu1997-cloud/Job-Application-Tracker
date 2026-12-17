import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { Cartcontext } from "../context/MainContext";
import Sidebar from "../common/Sidebar";
import Header from "../common/Header";

export default function Adminlayout() {
    const { user } = useContext(Cartcontext);

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
            <Sidebar />
            <div className="lg:ml-[250px] min-h-screen">
                <Header />
                <main className="p-4 sm:p-6 lg:p-8 max-w-[1500px] mx-auto">
                    <Outlet />
                </main>

            </div>
        </div>
    );
}