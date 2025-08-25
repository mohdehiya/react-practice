import React from 'react'
import {NavLink} from "react-router-dom"

const Navbar = () => {
  return (
    <>
    <div className="navbar">
        <h2>navbar</h2>
        
        <NavLink to='/Home'>React memo</NavLink>
        <NavLink to='/Usememo'>Usememo</NavLink>
    </div>
   </>
  )
}

export default Navbar