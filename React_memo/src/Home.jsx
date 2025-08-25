import React, { useState } from 'react'
import Count from './Count'
import Navbar from './Navbar'

const Home = () => {

    let [number,setNumber]=useState(0)


  return (
    <>
    <div className="outer">
        <div className="inner">
    <h2>{number}</h2>
    <button onClick={()=>{setNumber(number+1)}}>Increment </button>
    <button onClick={()=> {setNumber(number-1)}}>Decrement</button>
    </div>
    <Count/>
    </div>
    </>
  )
}

export default Home