import React from 'react'
import Home from "./component/home"
import Wish from "./component/wish"
import Gallary from "./component/gallary"
import {BrowserRouter,Routes,Route} from "react-router-dom"
import "./App.css"


function App() {
  return (
   
 <BrowserRouter>
<Routes>
  <Route path="/" element={<Home/>}></Route>
  <Route path="/wish" element={<Wish/>}></Route>
  <Route path="/gallary" element={<Gallary/>}></Route>
</Routes>

 </BrowserRouter>
 
  )
}

export default App