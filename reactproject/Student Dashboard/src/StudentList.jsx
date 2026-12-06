import React, { useEffect } from 'react'
import StudentCard from './StudentCard'

const StudentList = ({data}) => {

    useEffect(() => {
     
    }, [])
    
  return (
    <div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {
             data.map(ele => {
          return <StudentCard key={ele.id} data={ele}/>

       })
        }
         
            </div>
    </div>
  )
}

export default StudentList
