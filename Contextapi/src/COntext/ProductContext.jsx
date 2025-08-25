import { Children, createContext, useContext } from "react";



let ProductContext = createContext()



let ProductProvider =({children})=>{
    return(
                                                                               //  npm   node package manager
                                                                               
        < ProductContext.Provider value={{pName:"mobile"}}>
        {children}
        </ProductContext.Provider>
    )
}


let useSantanu=()=>{
    let p = useContext(ProductContext)
        
}


export default ProductProvider