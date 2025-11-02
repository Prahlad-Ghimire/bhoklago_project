import React from "react";
import { Routes, Route } from "react-router-dom";
import Clear from "./Clear";
import Contacting from "./Contacting";
import Loginsuccess from "./Loginsuccess";
import Insiderestaurant from "./insiderestaurant";


function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Clear />} />
        <Route path="/contacting" element={<Contacting />} />
        <Route path="/loginsuccess" element={<Loginsuccess />}/>
        <Route path="/Insiderestaurant" element={<Insiderestaurant />} />
      </Routes>
    </div>
  )
}
export default App;