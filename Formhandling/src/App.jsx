import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Signup from './pages/Signup'
import login from './pages/login'
import Login from './pages/login'
const App = () => {
  return (
    <>

    <BrowserRouter>

    <Routes>
         <Route path='/Signup' element = {<Signup/>}></Route>
         <Route path='/login' element = {<Login/>}></Route>

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App