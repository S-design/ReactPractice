import { useState } from 'react'
import Prac from './Components/prac'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    
    
    <><Prac /><button onClick={() => setCount((count) => count + 1)}>
      count is {count}
    </button></>
  
  )
}

export default App
