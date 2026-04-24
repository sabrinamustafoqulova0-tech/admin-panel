import React, { useEffect, useState } from "react";
import { useBrand } from "../store/Brands";
import DeleteIcon from "@mui/icons-material/Delete";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import Button from "@mui/material/Button";

const Brands = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [brandName, setBrandName] = useState("");
  const { dataB, GetBrand, AddBrand, DeleteBrand, EditBrand } = useBrand();
  useEffect(() => {
    GetBrand();
  }, []);
  return (
    <div className="p-[20px] md:w-[1150px]">
      <div className="flex justify-between">
        <table className="border-collapse w-[450px]">
          <thead>
            <tr>
              <td className="text-gray-500 border-b-3 border-gray-200 p-[10px]">
                Brands
              </td>
              <td className="text-gray-500 border-b-3 border-gray-200 p-[10px]">
                Action
              </td>
            </tr>
          </thead>
          <tbody>
            {dataB?.map((e) => {
              return (
                <tr>
                  <td className="border-b-3 border-gray-200 p-[10px]">
                    {e.brandName}
                  </td>
                  <td className="border-b-3 border-gray-200 p-[10px]">
                    <div className="flex gap-5">
                      <button
                        onClick={() => {
                          setIsEdit(true);
                          setCurrentId(e.id);
                          setBrandName(e.brandName);
                        }}
                        className="text-blue-600"
                      >
                        <BorderColorIcon />
                      </button>

                      <button
                        onClick={() => DeleteBrand(e.id)}
                        className="text-red-600"
                      >
                        <DeleteIcon />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <form className="p-[28px] flex items-end flex-col gap-3 w-[524px] border border-[#E5E5E5] rounded-[4px]">
          <p className="text-2xl font-bold mr-[290px]">Add new brand</p>
          <input
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            className="p-[10px] w-[100%] border border-[#E5E5E5] rounded-[4px]"
            placeholder="Brand name"
            type="text"
          />
          <Button
            onClick={() => {
              if (isEdit) {
                EditBrand(currentId, brandName);
              } else {
                AddBrand(brandName);
              }

              setBrandName("");
              setIsEdit(false);
            }}
            variant="contained"
          >
            {isEdit ? "Update" : "Create"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Brands;
