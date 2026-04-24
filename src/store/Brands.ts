import { create } from "zustand";
import { MyAxios } from "../utils/token";

interface IBrand {
  id: number;
  brandName: string;
}

interface IDataB {
  dataB: IBrand[];
}

export const  useBrand= create<IDataB>((set, get) => ({
  dataB: [],

  GetBrand: async () => {
    try {
      const { data } = await MyAxios.get("/Brand/get-brands");

      set({
        dataB: data.data,
      });
    } catch (error) {
      console.error(error);
    }
  },
  
  AddBrand: async (name) => {
    try {
      await MyAxios.post(`/Brand/add-brand?BrandName=${name}`);

      get().GetBrand()
    } catch (error) {
      console.error(error);
    }
  },
  DeleteBrand: async (id) => {
    try {
      await MyAxios.delete(`/Brand/delete-brand?id=${id}`);

      get().GetBrand()
    } catch (error) {
      console.error(error);
    }
  },
  EditBrand: async (id, edited) => {
    try {
      await MyAxios.put(`/Brand/update-brand?Id=${id}&BrandName=${edited}`);

      get().GetBrand()
    } catch (error) {
      console.error(error);
    }
  },

}));
