import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { 
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

import "./index.css";

// Context
import MainContext from "./context/MainContext";

// Layout
import Adminlayout from "./Layout/Adminlayout";

// Pages
import Log from "./pages/Log";
import AdminDashboard from "./pages/AdminDashboard";
import AllApplication from "./pages/AllApplication";
import AddApplication from "./pages/AddApplication";
import ApplicationDetail from "./pages/ApplicationDetail";
import Explore from "./pages/Explore";
import Settings from "./pages/Settings";

// tostify
import { ToastContainer } from "react-toastify";



// Router Configuration
const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* Login Page */}
      <Route path="/login" element={<Log />} />

      {/* Admin Layout */}
      <Route element={<Adminlayout />}>
        <Route path="/" element={<AdminDashboard />} />

        {/* Application Routes */}
        <Route path="/applications" element={<AllApplication />} />
        <Route path="/applications/add" element={<AddApplication />} />
        <Route path="/applications/edit/:id" element={<AddApplication />} />
        <Route path="/applications/:id" element={<ApplicationDetail />} />

        {/* Other Pages */}
        <Route path="/explore-jobs" element={<Explore />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </>
  )
);

// Render Application
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MainContext>
      <RouterProvider router={router} />
       <ToastContainer
        position="top-right"
        autoClose={2500}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </MainContext>
  </StrictMode>
);