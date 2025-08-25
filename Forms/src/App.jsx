
import './App.css'


import { BrowserRouter,Routes,Route, NavLink } from 'react-router-dom'
import React from 'react'
import About from './components/about';
import Login from './components/login';
import Navbar from './components/Navbar';

const App = () => {
  return (
    <BrowserRouter>
    <div className="outer">
    <div className="inner">
    <h3 id='logo'>logo</h3>
    <Navbar/>
     <Routes>

       <Route path="/"element= {<h1>wlcome home</h1>} />
      <Route path="/About"element={<About/>}/>
      <Route path="/Login"element={<Login/>}/>
     </Routes>
    </div>

    </div>
    </BrowserRouter>
  )
}

export default App