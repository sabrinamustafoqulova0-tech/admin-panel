import React, { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import BorderColorIcon from "@mui/icons-material/BorderColor";

import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import DeleteIcon from "@mui/icons-material/Delete";

import { useCatigory } from "../store/Carigory.ts";
import { useFormik } from "formik";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: "8px",
};

const Categories = () => {
  
  const [isEdit, setIsEdit] = useState(false);
  const [current, setCurrent] = useState(null);
  const [age, setAge] = useState("");

  const handleChange = (event) => {
    setAge(event.target.value);
  };
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const { dataC, GetCatigory, AddCatagory, EditCatagory,DeletCatagory } = useCatigory();

  useEffect(() => {
    GetCatigory();
  }, []);
  
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      CategoryName: current?.categoryName || "",
      CategoryImage: null,
    },
    onSubmit: async (values, { resetForm }) => {
      const obj = new FormData();

      obj.append("CategoryName", values.CategoryName);

      if (isEdit) {
        obj.append("Id", current.id);

        if (!values.CategoryImage) {
          alert("Image is required for edit");
          return;
        }

        obj.append("CategoryImage", values.CategoryImage);

        await EditCatagory(obj);
      } else {
        if (!values.CategoryImage) {
          alert("Image is required");
          return;
        }

        obj.append("CategoryImage", values.CategoryImage);

        await AddCatagory(obj);
      }

      handleClose();
      resetForm();
      setIsEdit(false);
    },
  });

  return (
    <div className="p-[20px] md:w-[1150px]">
      <div className="flex justify-between">
        <div className="flex gap-[20px]">
          <input className="border p-[10px]" type="text" placeholder="Search" />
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
        <Button onClick={handleOpen} variant="contained">
          <span className="text-2xl pr-[10px]">+ </span> Add User
        </Button>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
        >
          <Box sx={modalStyle}>
            <h2 className="text-xl font-bold mb-4">Add New Category</h2>
            <form
              onSubmit={formik.handleSubmit}
              className="flex flex-col gap-4"
            >
              <input
                name="CategoryName"
                value={formik.values.CategoryName}
                onChange={formik.handleChange}
                className="p-[10px] w-[100%] border border-[#E5E5E5] rounded-[4px]"
                type="text"
                placeholder="Name Carigory"
              />
              <input
                className="p-[10px] w-[100%] border border-[#E5E5E5] rounded-[4px]"
                type="file"
                name="CategoryImage"
                onChange={(event) => {
                  formik.setFieldValue(
                    "CategoryImage",
                    event.currentTarget.files[0],
                  );
                }}
              />
              <Button
                fullWidth
                variant="contained"
                color="primary"
                type="submit"
              >
                Save Category
              </Button>
            </form>
          </Box>
        </Modal>
      </div>
      <div className="flex flex-wrap justify-between gap-[16px] my-[40px]">
        {dataC?.map((e) => {
          return (
            <div className="w-[200px] justify-between items-start flex p-[20px] border-1 border-gray-400 rounded-[5px]">
              <div>
                <img
                  className="w-[52px] h-[54px] rounded-2xl"
                  src={import.meta.env.VITE_API_IMAGES + "/" + e.categoryImage}
                  alt=""
                />
                <p>{e.categoryName}</p>
              </div>

              <div className="flex flex-col">
              <Button
                onClick={() => {
                  setIsEdit(true);
                  setCurrent(e);
                  handleOpen();
                }}
              >
                <BorderColorIcon />
              </Button>

              <button onClick={()=>DeletCatagory(e.id)} className="text-red-600">
                <DeleteIcon />
              </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;
