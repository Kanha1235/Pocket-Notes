import React,{useState} from 'react'
import { clickedContext } from './clickedContext'

const ClickedContextProvider = ({children}) => {
    const[clicked,setClicked] = useState(false);
  return (
    <clickedContext.Provider value={{clicked,setClicked}}>
        {children}
    </clickedContext.Provider>
  )
}

export default ClickedContextProvider
