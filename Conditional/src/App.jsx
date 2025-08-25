import React, { useState } from 'react'
import Books from './components/Books'
import Comic from './components/Comic'

const App = () => {


  let [name , setname] = useState(true)

  let change = ()=> {
       name = setname(!name)
  }

  return (
    <>
    <h1>app components</h1>
    {
      name? <Books/> : <Comic/>
    }

    <button onClick={change}>click me {name? "Books" : "comics" }</button>
   
    </>
  )
}

export default App