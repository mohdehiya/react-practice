import React from 'react'
import { useCustom } from '../COntext/Usercontext'

const Hello = () => {

    let {stuAge , increase} = useCustom()

  return (
    <div>
        <h1>HELLO components</h1>

        <h2>{stuAge}</h2>

        <button onClick={increase}>increment by hello</button>
    </div>
  )
}

export default Hello


// import React from 'react'

// const hello = () => {
//   return (
//     <div>hello</div>
//   )
// }

// export default hello