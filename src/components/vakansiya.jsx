// export default function Vakansiya() {
//     return (
//         <div className="container mx-[80px] mt-[162px] ">
//             <h1 className="text-[40px] font-bold text-[#1a1a2e] mb-[28px] ">Vakansiya haqida batafsil</h1>
//             <div className="container   flex  flex-row gap-6 mr-[200px]">
//                 <div className="border border-[#DCE3EB] rounded-xl min-w-[1061px] h-[541px] ">
//                     <div className="flex flex-row justify-between">
//                         <h1 className="text-[32px] font-bold text-[#1a1a2e] mt-[40px] ml-[60px]">UI/UX designer</h1>
//                         <p className="text-gray-700 opacity-50 mr-10 mt-[30px] text-[16px]"> Joylashtirildi: 30.07.2024</p>
//                     </div>
//
//                     <div className="grid grid-cols-2">
//                         <div className="flex  gap-3 p-10 pl-[60px] ">
//                             <img className="rounded w-[65px] h-[65px]" src="/icon1.png"  alt=""/>
//                             <div className="flex flex-col">
//                                 <span className=" text-gray-600 opacity-50  text-xl font-stretch-50%">Ish joyi</span>
//                                 <span className="font-medium text-[28px] text-[#1a1a2e]">IT PARK</span>
//                             </div>
//                         </div>
//
//                         <div className="flex  gap-3 p-10 pl-[60px] ">
//                             <img className="rounded w-[65px] h-[65px]" src="/icon3.png"  alt=""/>
//                             <div className="flex flex-col">
//                                 <span className=" text-gray-600 opacity-50 text-xl font-stretch-50%">Ish vaqti</span>
//                                 <span className="font-medium text-[#1a1a2e] text-[28px]">9:00 dan 18:00gacha</span>
//                             </div>
//                         </div>
//                         <div className="flex  gap-3 p-10 pl-[60px]  ">
//                             <img className="rounded w-[65px] h-[65px]" src="/icon2.png"  alt=""/>
//                             <div className="flex flex-col">
//                                 <span className=" text-gray-600 opacity-50 text-xl font-stretch-50%">To'lov(Soatbay)</span>
//                                 <span className="font-medium text-[#1a1a2e] text-[28px]">50 000-100 000 so'm</span>
//                             </div>
//                         </div>
//                         <div className="flex  gap-3 p-10 pl-[60px] ">
//                             <img className="rounded w-[65px] h-[65px]" src="/icon4.png"  alt=""/>
//                             <div className="flex flex-col">
//                                 <span className=" text-gray-600 opacity-50 text-xl font-stretch-50%">Hudud</span>
//                                 <span className="font-medium text-[#1a1a2e] text-[28px]">Toshkent, Chilonzor tumani</span>
//                             </div>
//                         </div>
//                     </div>
//                     <div className="flex gap-[25px]  ml-[60px] mt-[25px]">
//                         <button
//                             className="bg-[#173162] w-[321px] h-[68px] text-[#fff] text-[24px] font-semibold rounded-xl ">
//                             Ariza berish
//                         </button>
//                         <img className="rounded w-[65px] h-[65px]   " src="/fon-icon-izbranniy.png" alt=""/>
//                         <img className=" w-[38px] h-[38px]  mt-[12px] ml-[-77px]" src="/izbranniy-icon.png" alt=""/>
//
//                     </div>
//                 </div>
//
//                 <div className="flex flex-col  w-[672px] h-[800px] gap-[25px]  ">
//                     <div className="flex flex-col border w-[672px] h-[126px] rounded-xl border-[#DCE3EB] ">
//                         <h1 className="m-8 mt-[20px] text-[32px] font-bold text-[#1a1a2e]">IT PARK</h1>
//                         <p className="ml-8 mt-[-23px] text-gray-600 opacity-50 text-xl font-stretch-50%">Toshkent</p>
//                     </div>
//
//                     <div className="flex flex-col border w-[672px] h-[390px]  border-[#DCE3EB] rounded-xl">
//                         <h1 className="mt-[32px] ml-[35px] text-[28px] font-bold text-[#1a1a2e] mb-[28px]">
//                             Muallifning shunga o’xshash e’lonlari
//                         </h1>
//                         <p className="  ml-[35px] font-medium text-[26px] text-[#1a1a2e]">UI/UX designer</p>
//                         <h3 className=" mt-[8px] ml-[35px] text-gray-600 opacity-50 text-xl font-stretch-50%">IT Company, Tashkent</h3>
//                         <p className="  ml-[35px] mt-[38px] font-medium text-[26px] text-[#1a1a2e]">UI/UX designer</p>
//                         <h3 className=" mt-[8px] ml-[35px] text-gray-600 opacity-50 text-xl font-stretch-50%">IT Company, Tashkent</h3>
//                         <p className="text-[#3d82ff] text-[24px] ml-[35px] mt-[37px]">Hamma e’lonlarni ko’rish</p>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
//
// }


export default function Vakansiya({ nomi, joy, maosh ,vaqt}) {
    return (
        <div className="p-4 border rounded-xl shadow-md mb-4">
            <h2 className="text-xl font-bold">{nomi}</h2>
            <p>Ish joy: {joy}</p>
            <p>Maosh: {maosh}</p>
            <p>Vaqti:{vaqt}</p>
        </div>
    );
}