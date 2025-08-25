import React, { useState } from 'react'
import './Login.css'

import { NavLink } from 'react-router-dom'


const Login = () => {

    let [name , setName] = useState("")

    let [email, setEmail ] = useState("")

    let [pass , setPass ] = useState("")

   
    let handleName = (e) =>{
        setName(e.target.value)
    }
    let handleEmail = (e) =>{
        setEmail(e.target.value)
    }
    let handlePass = (e) =>{
        setPass(e.target.value)
    }
    let handleSumbit = (e) => {

        e.preventDefault(); 
        console.log(name,email,pass);
        
        setName("")
        setEmail("")
        setPass("")
    }


  return (
    <div className='Login'>
        <div className="left">
      
          
           <h1>Login page</h1>

            <div className="inner">
                <form action=" " onSubmit={handleSumbit}>
                    <label htmlFor="">email: </label>
                    <input type="email" placeholder='Enter email' value={email} onChange={handleEmail}/>
                    <label htmlFor="">Passowrd:</label>
                    <input type="text" placeholder='enter Password'  value={pass} onChange={handlePass}/>
                    <button>register</button>
                </form>

                
            </div>
        </div>
        <div className="right">
        <img src="https://img.freepik.com/vetores-gratis/ilustracao-do-conceito-de-login-movel_114360-83.jpg" alt="" />
        </div>
        <footer>
                  <p>Already have an account</p>

                 <NavLink to='/'>Signup</NavLink>
         </footer>

           

        </div>
  )
}

export default Login