import React, { createContext, useContext, useState } from 'react'

   let userContext =  createContext()           //  creating context   any name we can give
   
   let UserProvider= ({children})=>{    
    
    let [number, setNumber] = useState(0)
    
        let increase = ()=>{
            setNumber(number+1)
        }                                                                    // we are craeting provider to provide properties
        return (
              <>
                <userContext.Provider value={{stuName: "virat" , stuAge: 20 , increase , number}}>
                        {children}

                </userContext.Provider>
              </>
       )
   }

    export const useCustom = ()=>{                             // default only one can export so using export here to export
        let p = useContext(userContext)
        return p                                            //  want to create custom hook
   }

export default UserProvider