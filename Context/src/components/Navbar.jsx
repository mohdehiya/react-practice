import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
  return (
    <>
    <nav>
    <div className='list'>
     <NavLink to="/">Home</NavLink>
      <NavLink to="/About">About</NavLink>
      <NavLink to="/Contact">Contact</NavLink>
    </div>
    </nav>
    </>
  )
}

export default Navbar