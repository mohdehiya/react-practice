import React, { useRef } from 'react'
import Navbar from './Navbar'

const Count = () => {

    let count = useRef(0)
  return (
    <>
    <div className="count">
         <h2>count number : {count.current++}</h2>
    </div>
    
    </>
  )
}

export default React.memo(Count)