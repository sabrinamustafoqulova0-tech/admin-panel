import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import logo from "../images/Group 1116606595 (2).png";
import Button from "@mui/material/Button";
import { useLogin } from "../store/LoginZustand";

import { useFormik } from "formik";
import { getDecodedToken } from "../utils/token";

const Login = () => {
  const navigate = useNavigate();

  const { GetLogin } = useLogin();

  const formik = useFormik({
    initialValues: {
      userName: "",
      password: "",
    },
   onSubmit: async (values, { resetForm }) => {
  const obj = {
    userName: values.userName,
    password: values.password,
  };

  const result = await GetLogin(obj);

  if (result) {
  const decoded = getDecodedToken();

  const roles =
    decoded[
      "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
    ];

  if (roles.includes("Admin") || roles.includes("SuperAdmin")) {
    navigate("/Layout");
  } else {
    alert("Access denied");
  }
}

  resetForm();
}
  });


  return (
    <>
      <div className="flex h-screen items-center gap-[100px]">
        <div className="w-[55%] h-[100%] bg-gray-900 p-[100px] text-white pt-[250px]">
          <p className="text-2xl text-[#ffffffcc]">Welcome to admin panel</p>
          <img src={logo} alt="" />
        </div>
        <div className="w-[400px]">
          <form  onSubmit={formik.handleSubmit} className="flex flex-col gap-[20px]">
            <h1 className="font-bold text-2xl">Login</h1>
            <input
              name="userName"
              value={formik.values.userName}
              onChange={formik.handleChange}
              className="border-[#E5E5E5] border-2 border p-[10px] rounded-[10px]"
              type="text"
              placeholder="Email"
            />
            <input
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              className="border-[#E5E5E5] border-2 border p-[10px] rounded-[10px]"
              type="text"
              placeholder="Password"
            />

            <Button type="button" className="text-center bg-[#fff0]">
              <p className="text-[#2563EB]">Register</p>
            </Button>

            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: "#2563EB",
                color: "white",
                padding: "10px",
              }}
            >
              Login In
            </Button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
