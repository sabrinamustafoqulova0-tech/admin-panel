import React, { useEffect, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import Button from "@mui/material/Button";
import { useSubCatagory } from "../store/SubCategory";
import { useCatigory } from "../store/Carigory";

const SubCategory = () => {
  const [categoryId, setCategoryId] = useState("");
  const [subName, setSubName] = useState("");
  const { dataS, GetSubCatagory, AddSubCatagory,DeleteCatagory } = useSubCatagory();
  const { dataC, GetCatigory } = useCatigory();
  useEffect(() => {
    GetSubCatagory();
    GetCatigory();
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
            {dataS?.map((e) => {
              return (
                <tr>
                  <td className="border-b-3 border-gray-200 p-[10px]">
                    {e.subCategoryName}
                  </td>
                  <td className="border-b-3 border-gray-200 p-[10px]">
                    <div className="flex gap-5">
                      <button className="text-blue-600">
                        <BorderColorIcon />
                      </button>
                      <button onClick={()=>{DeleteCatagory(e.id)}} className="text-red-600">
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
          <p className="text-2xl font-bold mr-[200px]">Add new SubCatagory</p>
          <select
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-[100%] border p-[10px] border-gray-400 rounded-[5px] "
          >
            <option value="">Ids</option>
            {dataC.map((c) => {
              return <option value={c.id}>{c.categoryName}</option>;
            })}
          </select>

          <input
            value={subName}
            onChange={(e) => setSubName(e.target.value)}
            placeholder="SubCategory name"
            className="p-[10px] w-[100%] border border-gray-400 rounded-[5px]"
          />
          <Button
            onClick={() => AddSubCatagory(categoryId, subName)}
            variant="contained"
          >
            Create
          </Button>
        </form>
      </div>
    </div>
  );
};

export default SubCategory;
