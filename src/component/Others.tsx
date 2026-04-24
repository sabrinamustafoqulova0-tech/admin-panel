
import { Link, Outlet } from "react-router-dom";


const Others = () => {
    
  return (
    <div className="p-[20px]">
      <div className="flex gap-4">
      <Link className="hover:bg-[#DBEAFE] hover:text-[#1D4ED8] rounded-[5px] p-[10px] px-[20px]" to={"/Layout/others"}>Categories</Link>
      <Link className="hover:bg-[#DBEAFE] hover:text-[#1D4ED8] rounded-[5px] p-[10px] px-[20px]" to={"/Layout/others/brands"}>Brands</Link>
      <Link className="hover:bg-[#DBEAFE] hover:text-[#1D4ED8] rounded-[5px] p-[10px] px-[20px]" to={"/Layout/others/subCategory"}>SubCategory</Link>
       
      </div>
    <div>
        <Outlet/>
    </div>
    </div>
  );
};

export default Others;
