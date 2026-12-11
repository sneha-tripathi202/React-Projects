import { createContext, useState } from "react";

export const theameContext=createContext()

export function TheameProvider (props){
   const [darkMode, setDarkMode] = useState(false);
  return(
    <div>
      <theameContext.Provider value={{darkMode,setDarkMode}}>
        {props.children}
      </theameContext.Provider>
    </div>
  )
}