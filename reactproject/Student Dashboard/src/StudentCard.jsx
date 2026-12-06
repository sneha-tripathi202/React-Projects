import React, { useEffect, useState } from 'react'
import StudentDetails from './StudentDetails'


const StudentCard = ({data}) => {
const [increase, setIncrease] = useState(data.marks)
    function increse(){
    console.log("hello");
     let i=increase+5
     setIncrease(i)
     
    }
  return (
    <div>
      <div className="bg-white rounded-2xl shadow-lg p-5 hover:shadow-xl transition">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">{data.name}</h2>

        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
          {data.marks}
        </span>
      </div>

      <StudentDetails />

      <button onClick={()=>increse()}  className="mt-5 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
        Increase Marks
      </button>
    </div>
    </div>
  )
}

export default StudentCard
