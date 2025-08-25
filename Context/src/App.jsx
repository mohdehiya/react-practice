import React, { useContext } from 'react'
import { BrowserRouter,Routes,Route } from 'react-router'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Navbar from './components/Navbar'
import UserProvider from './Context/Context'

const App = () => {
  return (
    <>
    
    <h1>app components</h1>
    <UserProvider>
       <BrowserRouter>
       <Navbar/>

    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/About' element={<About/>}></Route>
      <Route path='/Contact' element={<Contact/>}></Route>
    </Routes>
    </BrowserRouter>
    </UserProvider>
    
    </>
  )
}
export default App