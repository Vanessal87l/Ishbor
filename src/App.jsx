// import { Routes } from "react-router-dom"
// import './App.css'
// import Navbar from "./components/navbar.jsx";
// import Vakansiya from "./components/vakansiya.jsx";
// import Qoshimcha from "./components/qoshimcha.jsx";
//
// function App() {
//
//   return (
// //     <>
// // <Navbar/>
// // <Vakansiya/>
// //     <Qoshimcha/>
// //     </>
//
//   )
// }
//
// export default App


import {Routes} from "react-router-dom"
import './App.css'
import Navbar from "./components/navbar.jsx";
import Vakansiya from "./components/vakansiya.jsx";
import Qoshimcha from "./components/qoshimcha.jsx";
import vakansiyalar from "./data/vakansiyalar.js"; // 👈 BU YANGI QATOR

function App() {
    return (
        <>
            <Navbar/>

            <div className="container mx-auto mt-10">
                <h1 className="text-3xl font-bold mb-6">Vakansiyalar ro‘yxati</h1>

                {vakansiyalar.map((item) => (
                    <Vakansiya
                        key={item.id}
                        nomi={item.nomi}
                        joy={item.joy}
                        maosh={item.maosh}
                        vaqt={item.vaqti}
                    />
                ))}
            </div>

        </>
    )
}

export default App
