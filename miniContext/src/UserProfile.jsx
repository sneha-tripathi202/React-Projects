import React, { useContext } from 'react'
import {UserContext} from "./context/userContext"

const UserProfile = () => {
    const {user,setUser}=useContext(UserContext)
    console.log(user);
    
  return (
    <div>
      <h1>name:{user.name}</h1>
      <h1>age:{user.age}</h1>

    </div>
  )
}

export default UserProfile
