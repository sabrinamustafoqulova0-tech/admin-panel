import { create } from "zustand";
import { MyAxios } from "../utils/token";

interface ISubCatigory{
  id: number,
  subCategoryName: string
}
      

interface ICatigory {
  id: number,
  categoryImage: string,
  subCategories: ISubCatigory[],
  categoryName: string
}

interface IDataC {
  dataC: ICatigory[];
}

export const useCatigory = create<IDataC>((set, get) => ({
  dataC: [],


  GetCatigory: async () => {
    try {
      const { data } = await MyAxios.get("/Category/get-categories");

      set({
        dataC: data.data,
        
      });
    } catch (error) {
      console.error(error);
    }
  },
    AddCatagory:async(obj)=>{
      try {
          await MyAxios.post('/Category/add-category', obj)
          get().GetCatigory()
      } catch (error) {
        console.error(error);
      }
    },
    EditCatagory:async(edited)=>{
      try {
          await MyAxios.put('/Category/update-category', edited)
          get().GetCatigory()
      } catch (error) {
        console.error(error);
      }
    },
    DeletCatagory:async(id)=>{
      try {
          await MyAxios.delete(`/Category/delete-category?id=${id}`)
          get().GetCatigory()
      } catch (error) {
        console.error(error);
      }
    }

}));
