import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserProfile from './UserProfile'
import { UserProvider } from './context/userContext'

function App() {

  return (
    <>
    <UserProvider>
      <UserProfile/>
    </UserProvider>
    </>
  )
}

export default App
