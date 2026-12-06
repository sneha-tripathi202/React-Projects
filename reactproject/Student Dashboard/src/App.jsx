import React, { useEffect, useState } from 'react'
import StudentList from './StudentList'

const App = () => {
  const[data,setData]=useState([
 {id:1, name:"Sneha", marks:85},
 {id:2, name:"Rahul", marks:70},
 {id:3, name:"Aman", marks:90}
])

useEffect(() => {
console.log("student data loaded");

 
}, [])

  return (
    <div>
      <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-4xl font-bold text-center text-indigo-600 mb-8">
        Student Dashboard
      </h1>

      <StudentList data={data} />
    </div>
    </div>
  )
}

export default App
