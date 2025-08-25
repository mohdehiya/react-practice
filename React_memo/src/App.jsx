import React from 'react'
import Home from './Home'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Count from './Count'
import Navbar from './Navbar'
import Usememo from './Usememo'

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/Home' element={<Home/>}></Route>
       <Route path='/Usememo' element={<Usememo/>}></Route>
    </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default App