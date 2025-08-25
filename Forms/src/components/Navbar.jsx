import React from 'react'
import {NavLink} from 'react-router-dom'

const Navbar = () => {
  return (
    <>
    <div>

        <h1>Routing</h1>

        <ol>
            <li><NavLink to="/">Home</NavLink></li>
           <li> <NavLink to="/About">About</NavLink>  </li>
           <li> <NavLink to="/Login">Login</NavLink> </li>
        </ol>
    </div>
    </>
  )
}

export default Navbar