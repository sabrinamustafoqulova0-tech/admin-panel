import { create } from "zustand";
import { MyAxios, SaveToken } from "../utils/token";




export const useLogin = create((set, get) => ({

  GetLogin: async (obj) => {
    try {
      const { data } = await MyAxios.post("/Account/login", obj);
      SaveToken(data.data)
      return data.data;
    } catch (error) {
      console.error(error);
    }
  },
}));