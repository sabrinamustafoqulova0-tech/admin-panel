import { create } from "zustand";
import { MyAxios } from "../utils/token";

interface ISubCatagory {
  id: number;
  subCategoryName: string;
}

interface IDataB {
  dataS: ISubCatagory[];
}

export const  useSubCatagory= create<IDataB>((set, get) => ({
  dataS: [],

  GetSubCatagory: async () => {
    try {
      const { data } = await MyAxios.get("/SubCategory/get-sub-category");

      set({
        dataS: data.data,
      });
    } catch (error) {
      console.error(error);
    }
  },
  AddSubCatagory:async(id, name)=>{
    try {
      await MyAxios.post(`/SubCategory/add-sub-category?CategoryId=${id}&SubCategoryName=${name}`);
      get().GetSubCatagory
    } 
    catch (error) {
      console.error(error);
    }
  },
  DeleteCatagory:async(id)=>{
    try {
      await MyAxios.delete(`/SubCategory/delete-sub-category?id=${id}`);
      get().GetSubCatagory
      
    } 
    catch (error) {
      console.error(error);
    }
  }
}));
