import React, { useContext, useState } from 'react'
import { theameContext } from '../context/TheameContext'

const TheameChanger = () => {
const {darkMode,setDarkMode}=useContext(theameContext)
  return (
    <div
    >
      <button
        onClick={() => setDarkMode(!darkMode)}
        className={`relative w-20 h-10 rounded-full transition-all duration-300 ${
          darkMode ? "bg-indigo-600" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 w-8 h-8 rounded-full bg-white flex items-center justify-center transition-all duration-300 ${
            darkMode ? "translate-x-10" : "translate-x-1"
          }`}
        >
          {darkMode ? "🌙" : "☀️"}
        </span>
      </button>
    </div>
    
  )
}

export default TheameChanger
