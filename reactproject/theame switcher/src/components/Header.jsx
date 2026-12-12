import React, { useContext } from 'react'
import TheameChanger from './TheameChanger'
import { theameContext } from '../context/TheameContext'

const Header = () => {
  const {darkMode,setDarkMode}=useContext(theameContext)
  
  return (
    <div>
      <div className={`bg-blue-500 p-4 font-extrabold  text-xl flex justify-between `} >
        <h1 className='text-shadow-indigo-100'>TheameChanger</h1>
        <TheameChanger/>
      </div>
      <div className={`min-h-screen bg-amber-100 flex justify-center items-center ${darkMode? "bg-blue-950" : "bg-gray-500"}`}>
              <h1 className='text-white font-extrabold text-4xl'>Hello! Welcome to Theame Switcher : )</h1> 
      </div>
    </div>
  )
}

export default Header
