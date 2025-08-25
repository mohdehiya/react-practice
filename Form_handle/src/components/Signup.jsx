import React, { useState } from 'react'
import './Signup.css'

import { NavLink , useNavigate} from 'react-router-dom'


const Signup = () => {

    let [name , setName] = useState("")

    let [email, setEmail 

    ] = useState("")

    let [pass , setPass ] = useState("")

    let navigate = useNavigate()
   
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
        
        let user = {name,email,pass}
        console.log(user);


        localStorage.setItem("loginuser",JSON.stringify(user))
        
        setName("")
        setEmail("")
        setPass("")

        navigate("/Login")
    }


  return (
    <div className='signup'>
        <div className="left">
      
          <img src="https://img.freepik.com/vetores-gratis/ilustracao-do-conceito-de-login-movel_114360-83.jpg" alt="" />
        </div>
        <div className="right">

            <h1>signup</h1>

            <div className="inner">
                <form action=" " onSubmit={handleSumbit}>
                    <label htmlFor="">name:</label>
                    <input type="text" placeholder='Enter your name' value={name} onChange={handleName} />
                    <label htmlFor="">email: </label>
                    <input type="email" placeholder='Enter email' value={email} onChange={handleEmail}/>
                    <label htmlFor="">Passowrd:</label>
                    <input type="text" placeholder='enter Password'  value={pass} onChange={handlePass}/>
                    <button>register</button>
                </form>

                <footer>
                  <p>Already have an account</p>

                   <NavLink to="/Login">login</NavLink>
                </footer>

            </div>

        </div>
    </div>
  )
}

export default Signup