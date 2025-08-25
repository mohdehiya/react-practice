import React, { useState } from 'react'
import './Navbar.css'

const Navbar = () => {

    let [num1 , setnum1] = useState("")
    let [num2 , setnum2] = useState("")
    
    let handleNum2 = (e) =>{
        setnum2(e.target.value + e.target.value)
    }
  return (
    <>
    <div className='inner'>
    <div className='box1'>
             <input type="number" placeholder='enter number' value={num1} onChange={handleNum2}/>
    </div>
    <div className='box2'>
        <input type="number" placeholder='enter number' value={num2} onChange={handleNum2}/>
    </div>
    <button>ADD</button>
     <button>SUBSTRACTION</button>
      <button>MULTIPLY</button>
       <button>DIVIDE</button>

       <div className='result'>
        <input type="number" />
       </div>
    </div>
    </>

  )
}

export default Navbar