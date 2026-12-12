import React from 'react'
import Child from './Child'
import { useState } from 'react'

const App = () => {
  const [counter, setCounter] = useState(0)
  return (
    <div>
      <Child/>
      <button className='Button' onClick={()=>setCounter(counter+1)}>{counter}</button>
    </div>
  )
}

export default App
