import React, { useEffect, useState } from "react";
import img1 from "../images/div.MuiBox-root.png";
import img2 from "../images/iconly-glass-discount.svg.png";
import img3 from "../images/iconly-glass-tick.svg.png";

import { LineChart } from "@mui/x-charts/LineChart";
import { useProduct } from "../store/Products";

const Dashboard = () => {
  const { dataP, GetProduct } = useProduct();

  console.log(dataP, "j");

  useEffect(() => {
    GetProduct();
  }, []);
  const [isBold, setIsBold] = useState(false);
  const [isSemibold, setIsSemibold] = useState(false);
  return (
    <>
      <div className=" px-[48px] py-[28px]">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="flex md:w-[1100px] justify-between  my-[30px] ">
          <div>
            <div className="flex gap-4 mb-[20px] justify-between">
              <div className="flex bg-[#FEF3F2] rounded-[4px] w-[250px] p-[20px] gap-3 items-center ">
                <img src={img1} alt="" />
                <div>
                  <p className="text-gray-500">users</p>
                  <p className="text-2xl font-bold">$43.1k</p>
                </div>
              </div>
              <div className="flex bg-[#FFFAEB] rounded-[4px] w-[207px] p-[20px] gap-3 items-center">
                <img src={img2} alt="" />
                <div>
                  <p className="text-gray-500">products</p>
                  <p className="text-2xl font-bold">$43.1k</p>
                </div>
              </div>
              <div className="flex bg-[#F0FDF9] rounded-[4px] w-[207px] p-[20px] gap-3 items-center">
                <img src={img3} alt="" />
                <div>
                  <p className="text-gray-500">categories</p>
                  <p className="text-2xl font-bold">$43.1k</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm w-full max-w-3xl">
              <h2 className="text-lg font-bold text-[#1a1f2e] mb-4">
                Sales Revenue
              </h2>

              <div className="h-[300px] w-full">
                <LineChart
                  xAxis={[
                    {
                      data: [
                        "Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec",
                      ],
                      scaleType: "point",
                    },
                  ]}
                  series={[
                    {
                      data: [10, 5, 15, 10, 25, 35, 30, 50, 45, 25, 35, 30],
                      color: "#3b82f6",
                      width: 3,
                      showMark: false,
                    },
                  ]}
                  grid={{ horizontal: true }}
                  leftAxis={null}
                  bottomAxis={{
                    disableLine: true,
                    disableTicks: true,
                  }}
                  margin={{ left: 30, right: 30, top: 20, bottom: 30 }}
                />
              </div>
            </div>
          </div>

          <div className="w-[330px] px-[20px] pt-[10px] border-1 border-gray-200 rounded-[4px]">
            <h1 className="text-2xl font-bold">Products Get</h1>
            {dataP?.products?.slice(0,7).map((e) => {
              return (
                <>
                  <div className="flex justify-between mb-[10px] ">
                    <div className="flex gap-[10px]">
                      <img className="w-[52px] h-[54px] rounded-2xl" src={import.meta.env.VITE_API_IMAGES + "/" + e.image} alt="" />
                      <div>
                        <p className="font-bold text-[18px]">{e.productName}</p>
                        <p>{e.categoryName}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-green-400 text-end">{e.price}</p>
                      <p>in sales</p>
                    </div>
                  </div>
                </>
              );
            })}
          </div>
        </div>


            <div className="flex gap-9">
            <div className="flex-1 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm ">
              <h2 className="text-lg font-bold text-slate-800 mb-5">Recent Transactions</h2>
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-400 text-xs border-b border-gray-50">
                    <th className="pb-3 font-medium uppercase tracking-wider">Name</th>
                    <th className="pb-3 font-medium uppercase tracking-wider">Date</th>
                    <th className="pb-3 font-medium uppercase tracking-wider">Amount</th>
                    <th className="pb-3 font-medium uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm italic">
                  <tr className="border-b border-gray-50 last:border-0">
                    <td className="py-4 font-semibold text-slate-700">Jagarnath S.</td>
                    <td className="py-4 text-gray-500">24.05.2023</td>
                    <td className="py-4 font-bold text-slate-800">$124.97</td>
                    <td className="py-4">
                      <span className="bg-emerald-100 text-emerald-600 px-3 py-1 rounded-lg text-[11px] font-bold">Paid</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-50 last:border-0">
                    <td className="py-4 font-semibold text-slate-700">Anand G.</td>
                    <td className="py-4 text-gray-500">23.05.2023</td>
                    <td className="py-4 font-bold text-slate-800">$55.42</td>
                    <td className="py-4">
                      <span className="bg-indigo-50 text-indigo-400 px-3 py-1 rounded-lg text-[11px] font-bold">Pending</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

        <div className="flex-1 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-5">Top Products by Units Sold</h2>
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-400 text-xs border-b border-gray-50">
                    <th className="pb-3 font-medium uppercase tracking-wider">Name</th>
                    <th className="pb-3 font-medium uppercase tracking-wider text-right">Price</th>
                    <th className="pb-3 font-medium uppercase tracking-wider text-right">Units</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-gray-50 last:border-0">
                    <td className="py-4 flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-50 rounded-xl shrink-0"></div>
                      <span className="font-semibold text-slate-700">Men Grey Hoodie</span>
                    </td>
                    <td className="py-4 text-right font-bold text-slate-700">$49.90</td>
                    <td className="py-4 text-right text-gray-500 font-medium">204</td>
                  </tr>
                  <tr className="border-b border-gray-50 last:border-0">
                    <td className="py-4 flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-50 rounded-xl shrink-0"></div>
                      <span className="font-semibold text-slate-700">Women Striped T-Shirt</span>
                    </td>
                    <td className="py-4 text-right font-bold text-slate-700">$34.90</td>
                    <td className="py-4 text-right text-gray-500 font-medium">155</td>
                  </tr>
                </tbody>
              </table>
            </div>
            </div>
      </div>
    </>
  );
};

export default Dashboard;
