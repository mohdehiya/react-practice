import React, { createContext, useContext } from 'react'
import { useState } from 'react'

   let UserContext = createContext()
   let {Provider} = UserContext

const UserProvider = ({children}) => {


     let [Count, setCount] = useState(0)

     let increMent = ()=>{
        setCount(Count+1)
     }
     let decreMent= ()=>{
        setCount(Count-1)
     }
  return (
    <Provider value={{userName:"messi",userAge: 20, phone: 65446 , increMent, decreMent, Count}}>
     
            {children}   
    </Provider>
  )
}

export let useCustom = ()=>{
  return useContext(UserContext)
}

export default UserProvider