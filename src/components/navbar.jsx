export default function Navbar(){
    return(
        <nav className="w-[1920px] h-[90px] border border-[#DCE3EB]">
            <div className="flex justify-around gap-7 text-xl font-normal ">
                <div>
                    <img className="w-[144px] h-[33px] mt-[29px] ml-[80px]" src="/icon-ishon.png" alt=""/>
                </div>
                <div className="flex gap-10 text-[#1A1A2E] mt-[29px]  ">

                    <h2 className="w-[121px] h-[30px]">Bosh Sahifa</h2>
                    <h2 className="w-[117px] h-[30px]">Ish e'lonlari</h2>
                </div>
                <div className=" mt-[29px] ">
                <select className="outline-none rounded-2xl" name="" id="select_nav">
                        <option id="ish_beruvchi" className="rounded-2xl border" value="ish beruvchi"> Ish beruvchi</option>
                        <option id="companiya" className="rounded-2xl" value="companiya">Companiya</option>
                    </select>
                </div>
            </div>

        </nav>



    )

}