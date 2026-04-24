import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProduct } from "../store/Products";
import DeleteIcon from "@mui/icons-material/Delete";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import Pagination from "@mui/material/Pagination";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

const Product = () => {
  const { dataP, GetProduct, pagination, search, setSearch,DeleteProduct } = useProduct();


  useEffect(() => {
    GetProduct(pagination.pageNumber, pagination.pageSize, search);
  }, [search]);

  const [age, setAge] = useState("");

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  const handlePageChange = (event, value) => {
    GetProduct(value, pagination.pageSize, search);
  };
  const navigate=useNavigate()

  return (
    <div className="px-[48px] py-[28px]  md:w-[1200px]">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Product</h1>
        <Button onClick={()=>navigate("/Layout/addproduct")} variant="contained">
          <span className="text-2xl pr-[10px]">+ </span> Add User
        </Button>
      </div>
      <div className="flex justify-between my-[20px]">
        <div className="flex gap-[20px]">
          <input 
            value={search || ""}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-[10px]"
            type="text"
            placeholder="Search" />
          <Box sx={{ minWidth: 120 }}>
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">Age</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                label="Age"
                value={age}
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
            <td className="p-[20px] text-[#5A607F]">Id</td>
            <td className="p-[20px] text-[#5A607F]">Product Name</td>
            <td className="p-[20px] text-[#5A607F]">First Name</td>
            <td className="p-[20px] text-[#5A607F]">Category Name</td>
            <td className="p-[20px] text-[#5A607F]">Price</td>
            <td className="p-[20px] text-[#5A607F]">hasDiscount</td>
            <td className="p-[20px] text-[#5A607F]">Actions</td>
          </tr>
        </thead>
        <tbody>
          {dataP?.products?.map((e) => {
            return (
              <>
                <tr>
                  <td className="py-[10px]">{e.id}</td>
                  <td className="py-[10px]">
                    <img
                      className="w-[52px] h-[54px] rounded-2xl"
                      src={import.meta.env.VITE_API_IMAGES + "/" + e.image}
                      alt=""
                    />
                  </td>
                  <td className="py-[10px]">{e.productName}</td>
                  <td className="py-[10px]">{e.categoryName}</td>
                  <td className="py-[10px]">{e.price}</td>
                  <td className="py-[10px]">
                    <span
                      className={`${e.hasDiscount ? "text-green-700 bg-green-200 px-[8px] rounded-[5px]" : "text-gray-700 bg-gray-200 px-[8px] rounded-[5px]"}`}
                    >
                      {e.hasDiscount ? "Paid" : "Out of Stock"}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-5">
                      <button onClick={()=>navigate(`/Layout/addproduct/${e.id}`)} className="text-blue-600">
                        <BorderColorIcon />
                      </button>
                      <button onClick={()=>{DeleteProduct(e.id)}} className="text-red-600">
                        <DeleteIcon />
                      </button>
                    </div>
                  </td>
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

export default Product;
