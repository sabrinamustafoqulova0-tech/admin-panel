import { create } from "zustand";
import { MyAxios } from "../utils/token";

export interface IProducts {
  id: number;
  productName: string;
  image: string;
  categoryName: string;
  price: number;
  color: string;
  hasDiscount: boolean;
  discountPrice: number;
  quantity: number;
  productInMyCart: boolean;
  categoryId: number;
  productInfoFromCart: null;
}

export interface IData1 {
  products: IProducts[];
  brands: IBrands[];
}

export interface IImages {
  id: number;
  images: string;
}

export interface IBrands {
  id: number;
  brandName: string;
}

export interface IProductInfo {
  id: number;
  quantity: number;
}

export interface IUsers {
  userId: string;
  userName: string;
  fullName: string;
  imageName: string;
}

export interface IInfo {
  id: number;
  brand: string;
  images: IImages[];
  users: IUsers[];
  productInfoFromCart: IProductInfo[];
  price: number;
  color: string;
  hasDiscount: boolean;
  discountPrice: number;
  quantity: number;
  productInMyCart: boolean;
  categoryId: number;
  productName: string;
  description: string;
  weight: null;
  size: null;
  code: string;
  subCategoryId: number;
}

export interface IColor {
  id: number,
  colorName: string;
}

export interface Data1Store {
  dataP: IData1[];
  dataCo: IColor[];
  dataId:IInfo[] | null;
}

export const useProduct = create<Data1Store>((set, get) => ({
  dataP: [],
  pagination: {},
  search: "",
  dataId:[],

  setSearch: (value) => set({ search: value }),

  GetProduct: async (PageNumber, PageSize, search = "") => {
    try {
      const { data } = await MyAxios.get(
        `/Product/get-products?PageNumber=${PageNumber}&PageSize=${PageSize}&productName=${search}`,
      );
      set({
        dataP: data.data,
        pagination: {
          totalPage: data.totalPage,
          pageNumber: data.pageNumber,
          pageSize: data.pageSize,
        },
      });
    } catch (error) {
      console.error(error);
    }
  },

  DeleteProduct: async (id) => {
    try {
      await MyAxios.delete(`/Product/delete-product?id=${id}`);
      get().GetProduct();
    } catch (error) {
      console.error(error);
    }
  },

  AddProduct: async (obj) => {
    try {
      await MyAxios.post("/Product/add-product", obj);
      get().GetProduct();
    } catch (error) {
      console.error(error);
    }
  },
  EdditProduct: async () => {
    try {
      await MyAxios.put(``);
      get().GetProduct();
    } catch (error) {
      console.error(error);
    }
  },
  EdditProductById: async (id,bId,cId,pname,desc,qn,wh,sz,code,price,hasD,dprice,subcId) => {
    try {
      await MyAxios.put(`/Product/update-product?Id=${id}&BrandId=${bId}&ColorId=${cId}&ProductName=${pname}&Description=${encodeURIComponent(desc)}&Quantity=${qn}&Weight=${wh}&Size=${sz}&Code=${code}&Price=${price}&HasDiscount=${hasD}&DiscountPrice=${dprice}&SubCategoryId=${subcId}`);
      get().GetProduct();
    } catch (error) {
      console.error(error);
    }
  },
  dataCo: [],


  GetById:async (id) => {
    try {
      const {data}=await MyAxios.get(`/Product/get-product-by-id?id=${id}`)
     set({
        dataId: data.data,
        
      });
    } 
    catch (error) {
      console.error(error);
      
    }
  },

  GetColor: async () => {
    try {
      const { data } = await MyAxios.get("/Color/get-colors");
      
      set({
        dataCo: data.data,
      });
    } catch (error) {
      console.error(error);
    }
  },
}));
