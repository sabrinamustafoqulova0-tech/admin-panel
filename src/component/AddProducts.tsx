import React, { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate, useParams } from "react-router-dom";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useFormik } from "formik";

import { useBrand } from "../store/Brands";
import { useProduct } from "../store/Products";
import { useSubCatagory } from "../store/SubCategory";

const AddProducts = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    AddProduct,
    dataCo,
    GetColor,
    dataId,
    GetById,
    EdditProductById,
  } = useProduct();

  const { dataB, GetBrand } = useBrand();
  const { dataS, GetSubCatagory } = useSubCatagory();

  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [colorId, setColorId] = useState("");
  const [subCategoryId, setSubCategoryId] = useState("");
  const [brandId, setBrandId] = useState("");
  const [hasDiscount, setHasDiscount] = useState(false);

  const editor = useEditor({
    extensions: [StarterKit],
    content: "",
    editorProps: {
      attributes: {
        class:
          "prose prose-sm focus:outline-none w-full p-4 min-h-[128px] overflow-y-auto",
      },
    },
    onUpdate: ({ editor }) => {
      formik.setFieldValue("Description", editor.getHTML());
    },
  });

  // ✅ Formik
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      ProductName: "",
      Code: "",
      Price: "",
      DiscountPrice: "",
      Quantity: "",
      Description: "",
      Size: "",
      Weight: "",
    },
    onSubmit: async (values, { resetForm }) => {
      try {
        if (id) {
          await EdditProductById(
            id,
            brandId,
            colorId,
            values.ProductName,
            values.Description,
            values.Quantity,
            values.Weight,
            values.Size,
            values.Code,
            values.Price,
            hasDiscount,
            values.DiscountPrice,
            subCategoryId
          );
        } else {
          const formData = new FormData();

          formData.append("ProductName", values.ProductName);
          formData.append("Code", values.Code);
          formData.append("Price", values.Price);
          formData.append("Quantity", values.Quantity);
          formData.append("Description", values.Description);
          formData.append("SubCategoryId", subCategoryId);
          formData.append("BrandId", brandId);
          formData.append("ColorId", colorId);
          formData.append("HasDiscount", String(hasDiscount));

          if (values.DiscountPrice) {
            formData.append("DiscountPrice", values.DiscountPrice);
          }
          if (values.Size) {
            formData.append("Size", values.Size);
          }
          if (values.Weight) {
            formData.append("Weight", values.Weight);
          }

          imageFiles.forEach((file) => {
            formData.append("Images", file);
          });

          await AddProduct(formData);
        }

        resetForm();
        navigate("/Layout/product");
      } catch (error) {
        console.error(error);
      }
    },
  });

  useEffect(() => {
    GetBrand();
    GetColor();
    GetSubCatagory();

    if (id) {
      GetById(id);
    }
  }, []);

  useEffect(() => {
    if (id && dataId) {
      formik.setValues({
        ProductName: dataId.productName || "",
        Code: dataId.code || "",
        Price: dataId.price || "",
        DiscountPrice: dataId.discountPrice || "",
        Quantity: dataId.quantity || "",
        Description: dataId.description || "",
        Size: dataId.size || "",
        Weight: dataId.weight || "",
      });

      editor?.commands.setContent(dataId.description || "");

      setSubCategoryId(dataId.subCategoryId || "");
      setBrandId(dataId.brandId || "");
      setColorId(dataId.colorId || "");
      setHasDiscount(dataId.hasDiscount || false);
    }
  }, [dataId]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setImageFiles(files);

    const previews = files.map((file) => URL.createObjectURL(file));
    setImagePreviews(previews);
  };

  const removeImage = (index) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  if (!editor) return null;

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="p-6 w-[1200px] mx-auto flex flex-col gap-6"
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button type="button" onClick={() => navigate("/Layout/product")}>
            <ArrowBackIcon />
          </button>
          <div className="flex gap-2 text-2xl font-bold">
            <span className="text-gray-400">Products</span>
            <span>/</span>
            <span>{id ? "Edit" : "Add new"}</span>
          </div>
        </div>

        <div className="flex gap-4">
          <Button variant="outlined">Cancel</Button>
          <Button type="submit" variant="contained">
            {id ? "Update Product" : "Save Product"}
          </Button>
        </div>
      </div>


      <div className="flex gap-6">
        <div className="flex-1 flex flex-col gap-6">

          <div className="bg-white p-6 rounded-xl border shadow-sm flex flex-col gap-6">
            <h2 className="font-semibold text-lg text-slate-800">Information</h2>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  ProductName *
                </label>
                <input
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-100 outline-none transition"
                  placeholder="ProductName"
                  name="ProductName"
                  value={formik.values.ProductName}
                  onChange={formik.handleChange}
                  required
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  Code *
                </label>
                <input
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-100 outline-none transition"
                  placeholder="Code"
                  name="Code"
                  value={formik.values.Code}
                  onChange={formik.handleChange}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  Sub Category *
                </label>
                <select
                  onChange={(e) => setSubCategoryId(e.target.value)}
                  value={subCategoryId}
                  className="w-full border p-3 border-gray-400 rounded-lg"
                  required
                >
                  <option value="">Select Sub Category</option>
                  {dataS?.map((c) => (
                    <option key={c.id} value={c.id}>{c.subCategoryName}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  Brand *
                </label>
                <select
                  onChange={(e) => setBrandId(e.target.value)}
                  value={brandId}
                  className="w-full border p-3 border-gray-400 rounded-lg"
                  required
                >
                  <option value="">Select Brand</option>
                  {dataB?.map((b) => (
                    <option key={b.id} value={b.id}>{b.brandName}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Description *
              </label>
              <div className="flex flex-col border rounded-lg overflow-hidden border-gray-200">
                <div className="bg-gray-50 p-2 border-b flex gap-2 items-center">
                  <button
                    type="button"
                    onClick={() => editor.chain().focus().unsetAllMarks().run()}
                    className="text-xs font-medium text-gray-500 px-3 py-1 hover:bg-gray-200 rounded transition"
                  >
                    Normal
                  </button>
                  <div className="w-[1px] h-4 bg-gray-300 mx-1"></div>
                  <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={`w-8 h-8 flex items-center justify-center rounded font-bold ${
                      editor.isActive("bold") ? "bg-blue-600 text-white" : "hover:bg-gray-200"
                    }`}
                  >
                    B
                  </button>
                  <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={`w-8 h-8 flex items-center justify-center rounded italic ${
                      editor.isActive("italic") ? "bg-blue-600 text-white" : "hover:bg-gray-200"
                    }`}
                  >
                    I
                  </button>
                </div>
                <div className="cursor-text bg-white">
                  <EditorContent editor={editor} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border shadow-sm flex flex-col gap-4">
            <h2 className="font-semibold">Price & Stock</h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  Price ($) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  className="p-3 border rounded-lg"
                  placeholder="0.00"
                  name="Price"
                  value={formik.values.Price}
                  onChange={formik.handleChange}
                  required
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  Discount Price
                </label>
                <input
                  type="number"
                  step="0.01"
                  className="p-3 border rounded-lg"
                  placeholder="0.00"
                  name="DiscountPrice"
                  value={formik.values.DiscountPrice}
                  onChange={formik.handleChange}
                  disabled={!hasDiscount}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  Quantity *
                </label>
                <input
                  type="number"
                  className="p-3 border rounded-lg"
                  placeholder="0"
                  name="Quantity"
                  value={formik.values.Quantity}
                  onChange={formik.handleChange}
                  required
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="hasDiscount"
                checked={hasDiscount}
                onChange={(e) => setHasDiscount(e.target.checked)}
                className="w-4 h-4"
              />
              <label htmlFor="hasDiscount" className="text-sm cursor-pointer">
                Has Discount
              </label>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border shadow-sm flex flex-col gap-4">
            <h2 className="font-semibold">Options (Size & Weight)</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  Size (Optional)
                </label>
                <input
                  className="p-3 border rounded-lg"
                  placeholder="e.g. S, M, L"
                  name="Size"
                  value={formik.values.Size}
                  onChange={formik.handleChange}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  Weight (Optional)
                </label>
                <input
                  className="p-3 border rounded-lg"
                  placeholder="e.g. 1.5kg"
                  name="Weight"
                  value={formik.values.Weight}
                  onChange={formik.handleChange}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="w-[320px] flex flex-col gap-6">
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <h2 className="font-semibold mb-3">ColorId *</h2>
            <select
              className="w-full p-3 border rounded-lg outline-none bg-white mb-4"
              value={colorId}
              onChange={(e) => setColorId(e.target.value)}
              required
            >
              <option value="">Select Color</option>
              {dataCo.map((color) => (
                <option key={color.id} value={color.id}>
                  {color.colorName}
                </option>
              ))}
            </select>
            <div className="flex flex-wrap gap-2">
              {dataCo.map((color) => (
                <div
                  key={color.id}
                  className={`w-6 h-6 rounded-full border border-gray-300 cursor-pointer ${
                    Number(colorId) == color.id ? "ring-2 ring-blue-500 ring-offset-2" : ""
                  }`}
                  style={{ backgroundColor: color.colorName }}
                  onClick={() => setColorId(color.id)}
                />
              ))}
            </div>
          </div>

          {/* Images секция */}
          <div className="bg-white p-6 rounded-xl border shadow-sm flex flex-col gap-4">
            <h2 className="font-semibold">Images *</h2>
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <p className="mb-2 text-sm text-gray-500 font-semibold">
                  Click to upload
                </p>
                <p className="text-xs text-gray-400">
                  PNG, JPG or WEBP (Max 5MB each)
                </p>
              </div>
              <input
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </label>

            {imagePreviews.length > 0 && (
              <div className="flex flex-col gap-3">
                {imagePreviews.map((preview, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-2 border rounded-lg"
                  >
                    <div className="flex gap-3 items-center">
                      <img
                        src={preview}
                        alt={`Preview ${index + 1}`}
                        className="w-10 h-10 object-cover rounded"
                      />
                      <span className="text-xs text-gray-500 font-medium">
                        {imageFiles[index]?.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="text-red-400 hover:text-red-600 transition"
                    >
                      🗑
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </form>
  );
};

export default AddProducts;