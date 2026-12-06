import React, { useState } from "react";

export const UserContext=React.createContext()

export function UserProvider({children}){
const [user, setUser] = useState({name:"sneha",age:21})

return(
    <UserContext.Provider value={{user,setUser}}>
    {children}
    </UserContext.Provider>
)
}