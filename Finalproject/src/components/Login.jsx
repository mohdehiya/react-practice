import React from 'react'
import "./Login.css"
import { NavLink } from 'react-router-dom'

const Login = () => {
  return (
    <>
    <div className="outer">
        <div className="inner">
            <form action="">
              <label htmlFor="">ENTER EMAIL:</label>
              <input type="email" placeholder='Enter Email' />
              <label htmlFor="">ENTER PASSWORD:</label>
              <input type="password" placeholder='Enter Password' />
              <button>LOGIN</button>
              <NavLink to="/">Signup?</NavLink>
            </form>
        </div>
    </div>
    </>
  )
}

export default Login