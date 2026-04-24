import { create } from "zustand";
import { MyAxios } from "../utils/token";

interface IRoles {
  id: string;
  name: string;
}

interface IData {
  userName: string;
  userId: string;
  image: string;
  userRoles: IRoles[];
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dob: string;
}

interface IUser {
  pageNumber: number;
  pageSize: number;
  totalPage: number;
  totalRecord: number;
  data: IData[];
}

interface IDataU {
  dataU: IUser[];
}

export const useUser = create<IDataU>((set, get) => ({
  dataU: [],
  pagination: {},
  search: "",

  setSearch: (value) => set({ search: value }),

  GetUser: async (PageNumber,PageSize, search = "") => {
    try {
      const { data } = await MyAxios.get(
        `/UserProfile/get-user-profiles?PageNumber=${PageNumber}&PageSize=${PageSize}&UserName=${search}`,
      );

      set({
        dataU: data.data,
        pagination: {
            totalPage: data.totalPage,
            pageNumber: data.pageNumber,
            pageSize: data.pageSize,
        }
      });
    } catch (error) {
      console.error(error);
    }
  },

  
  EditById: async (editedId) => {
    try {
      await MyAxios.put("/UserProfile/update-user-profile",editedId);
    } catch (error) {
      console.error(error);
    }
  },
}));
