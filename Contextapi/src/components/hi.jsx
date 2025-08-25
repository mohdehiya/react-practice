import React, { useContext } from 'react'
import { useCustom } from '../COntext/Usercontext'

const Hi = () => {

   let {stuName , increase, number} = useCustom()


  return (
    <div>
      <h1>hi components</h1>

      <h2>{number}</h2>
      
      <h2>{stuName}</h2>

      <button onClick={increase}>increment by hi</button>

    </div>
  )
}

export default Hi



// import React from 'react'

// const hi = () => {

     
//   return (
//     <div>hi</div>
//   )
// }

// export default hi