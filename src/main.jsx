import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

// Layout
import Adminlayout from "./Layout/Adminlayout";

// Dashboard
import AdminDashboard from "./pages/AdminDashboard";

// color
import Allcolor from "./pages/colour/Allcolor";
import Addcolor from "./pages/colour/Addcolor";

// Material
import AllMaterial from "./pages/Matarial/AllMaterial";
import AddMaterial from "./pages/Matarial/AddMaterial";

// Category
import AllCategory from "./pages/Category/AllCategory";
import AddCategory from "./pages/Category/AddCategory";

// SubCategory
import AllSubCategory from "./pages/SubCategory/AllSubCategory";
import AddSubCategory from "./pages/SubCategory/AddSubCategory";

// product
import AllProduct from "./pages/Product/AllProduct";
import AddProduct from "./pages/Product/AddProduct";

// Testimonial
import AllTestimonial from "./pages/Testimonial/AllTestimonial";
import AddTestimonial from "./pages/Testimonial/AddTestimonial";

// country  
import AllCountry from "./pages/Country/AllCountry";
import AddCountry from "./pages/Country/AddCountry";

// Faq  
import AllFAQ from "./pages/FAQ/AllFAQ";
import AddFAQ from "./pages/FAQ/AddFAQ";




const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Adminlayout />}>

      {/* Dashboard */}
      <Route path="/"  element={<AdminDashboard />} />

      {/* color */}
      <Route path="/Allcolor" element={ <Allcolor/> } />
      <Route path="/Addcolor" element={ <Addcolor/> } />

    {/* Material */}
    <Route path="/AllMaterial" element={ <AllMaterial/> } />
    <Route path="/AddMaterial" element={ <AddMaterial/> } />

    {/* Category */}
    <Route path="/AllCategory" element={ <AllCategory/> } />
    <Route path="/Addcategory" element={ <AddCategory/> } />

      {/* SubCategory */}
      <Route path="/Allsubcategory" element={ <AllSubCategory/> } />
      <Route path="/Addsubcategory"  element={ <AddSubCategory/> } />

      {/* Product */}
      <Route path="/Allproduct" element={ <AllProduct/> } />
      <Route path="/Addproduct" element={ <AddProduct/> } />

      {/* Testimonial */}

      <Route path="/Alltestimonial" element={ <AllTestimonial/> } />
      <Route path="/Addtestimonial" element={ <AddTestimonial/> } />

      {/* Country  */}
      <Route path="/Allcountry" element={<AllCountry/>} />
      <Route path="/Addcountry" element={ <AddCountry/> }/>

      {/* Faq */}
      <Route path="/Allfaq" element={<AllFAQ/> } />
      <Route path="/Addfaq" element={<AddFAQ/> } />
    </Route>
  )
);


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);