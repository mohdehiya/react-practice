import React from 'react'
import Hello from './components/hello'
import Hi from './components/hi'
import UserProvider from './COntext/Usercontext'
// import ProductProvider from './COntext/ProductContext'


const App = () => {
  return (
    <>
     <h1>jjjj</h1>
 

  <UserProvider>

      <Hello/>
      <Hi/>
  </UserProvider>


    </>
  )
}

export default App