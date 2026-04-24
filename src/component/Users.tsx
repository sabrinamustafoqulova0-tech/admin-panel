import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import Button from "@mui/material/Button";
import DeleteIcon from "@mui/icons-material/Delete";
import BorderColorIcon from "@mui/icons-material/BorderColor";

import { useUser } from "../store/User";
import Pagination from "@mui/material/Pagination";

import { IUsers } from "../store/Products";

const Users = () => {
  const [age, setAge] = useState("");

  const handleChange = (event) => {
    setAge(event.target.value);
  };


  const { dataU, GetUser, search, setSearch, pagination } = useUser();
  console.log(pagination);

  console.log(dataU);

  useEffect(() => {
    GetUser(pagination.pageNumber, pagination.pageSize, search);
  }, [search]);

  const handlePageChange = (event, value) => {
  GetUser(value, pagination.pageSize, search);
};

  return (
    <div className="p-[20px] md:w-[1200px]">
      <h1 className="text-3xl font-bold mb-[30px]">Users</h1>
      <div className="flex justify-between">
        <div className="flex gap-[20px]">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-[10px]"
            type="text"
            placeholder="Search"
          />
          <Box sx={{ minWidth: 120 }}>
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">Age</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={age}
                label="Age"
                onChange={handleChange}
              >
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </div>
        <div className="flex gap-[10px]">
          <Button sx={{ border: "1px solid gray" }}>
            <DeleteIcon />
          </Button>
          <Button sx={{ border: "1px solid gray" }}>
            <BorderColorIcon />
          </Button>
        </div>
      </div>

      <table className="w-[100%] border-collapse ">
        <thead className="border-b-2 border-gray-500">
          <tr>
            <td className="p-[20px] text-[#5A607F]">User Image</td>
            <td className="p-[20px] text-[#5A607F]">User Name</td>
            <td className="p-[20px] text-[#5A607F]">First Name</td>
            <td className="p-[20px] text-[#5A607F]">Last Name</td>
            <td className="p-[20px] text-[#5A607F]">Dob</td>
            <td className="p-[20px] text-[#5A607F]">Email</td>
            <td className="p-[20px] text-[#5A607F]">Phone Number</td>
          </tr>
        </thead>
        <tbody>
          {dataU.map((e) => {
            return (
              <>
                <tr>
                  <td><img
                      className="w-[52px] h-[54px] rounded-2xl"
                      src={import.meta.env.VITE_API_IMAGES + "/" + e.image}
                      alt=""
                    /></td>
                  <td className="py-[10px]">{e.userName}</td>
                  <td className="py-[10px]">{e.firstName}</td>
                  <td className="py-[10px]">{e.lastName}</td>
                  <td className="py-[10px]">{e.dob}</td>
                  <td className="py-[10px]">{e.email}</td>
                  <td className="py-[10px]">{e.phoneNumber}</td>
                </tr>
              </>
            );
          })}
        </tbody>
      </table>
      <Pagination
  count={pagination?.totalPage}
  onChange={handlePageChange}
  variant="outlined"
  shape="rounded"
/>
    </div>
  );
};

export default Users;
