import React from "react";
import { lazy } from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Categories from "./component/Categories";
import Brands from "./component/Brands";
import SubCategory from "./component/SubCategory";

const Layout = lazy(() => import("./Layout/Layout"));
const Login = lazy(() => import("./component/Login"));
const Dashboard = lazy(() => import("./component/Dashboard"));
const Users = lazy(() => import("./component/Users"));
const Product = lazy(() => import("./component/Product"));
const Others = lazy(() => import("./component/Others"));
const AddProducts = lazy(() => import("./component/AddProducts"));

const App = () => {
  return (
    <>
    
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<Login />} />
          <Route path="/Layout" element={<Layout />}>
            <Route path="/Layout" element={<Dashboard />} />
            <Route path="/Layout/users" element={<Users />} />
            <Route path="/Layout/product" element={<Product />} />
            <Route path="/Layout/others" element={<Others />} />
            <Route path="/Layout/addproduct" element={<AddProducts />} />
            <Route path="/Layout/addproduct/:id" element={<AddProducts />} />
          <Route path="/Layout/others" element={<Others />}>
            <Route path="/Layout/others" element={<Categories />} />
            <Route path="/Layout/others/brands" element={<Brands />} />
            <Route path="/Layout/others/subCategory" element={<SubCategory />} />
          </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
