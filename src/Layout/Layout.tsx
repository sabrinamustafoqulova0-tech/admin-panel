import React from "react";
import { Link, Outlet } from "react-router-dom";
import logo from "../images/Group 1116606595 (1).png";
import {
  Search,
  GridView,
  ListAlt,
  Inventory2,
  Folder,
  NotificationsNone,
  KeyboardArrowDown,
} from "@mui/icons-material";

const Layout = () => {
  return (
    <>
      <div className="flex items-center justify-between px-5 h-16 bg-[#1a1f2e] text-white border-b border-[#333]">
        <div className="w-[200px]">
          <img src={logo} alt="logo" className="h-[30px]" />
        </div>

        <div className="flex items-center bg-[#2a2f3e] px-[15px] py-[5px] rounded-lg w-[400px]">
          <Search className="text-[#888] text-[20px]" />
          <input
            placeholder="Search..."
            className="bg-transparent border-none text-white ml-2.5 outline-none w-full"
          />
        </div>

        <div className="flex items-center gap-5">
          <div className="relative">
            <NotificationsNone />
            <span className="absolute -top-1 -right-1 bg-[#3b82f6] rounded-full px-1.5 py-0.5 text-[10px]">
              5
            </span>
          </div>

          <div className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-[#2ecc71] flex items-center justify-center font-bold">
              R
            </div>
            <span>Randhir kumar</span>
            <KeyboardArrowDown />
          </div>
        </div>
      </div>






      <div className="flex">
      <div className="w-[15%] h-[1050px] bg-[#1a1f2e] p-[20px_10px]">
        <div className="flex items-center p-3 rounded-lg text-[#a0a0a0] cursor-pointer">
          <GridView className="mr-[15px]" />
          <Link to={"/Layout"}>Dashboard</Link>
        </div>

        <div className="flex items-center p-3 rounded-lg text-[#a0a0a0] cursor-pointer mb-[5px]">
          <ListAlt className="mr-[15px]" />
          <Link to={"/Layout/users"} className="font-bold">Users</Link>
        </div>

        <div className="flex items-center p-3 rounded-lg text-[#a0a0a0] cursor-pointer">
          <Inventory2 className="mr-[15px]" />
          <Link to={"/Layout/product"}>Product</Link>
        </div>

        <div className="flex items-center p-3 rounded-lg text-[#a0a0a0] cursor-pointer">
          <Folder className="mr-[15px]" />
          <Link to={"/Layout/others"}>Other</Link>
        </div>
      </div>
      <div>
        <Outlet/>
      </div>
      </div>
    </>
  );
};

export default Layout;