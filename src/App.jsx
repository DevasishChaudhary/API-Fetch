import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FetchApi from './assets/component/FetchApi'


function App() {
  const [count, setCount] = useState(0)
    
  return (
    <>
      <FetchApi/>
      
    </>
  )
}

export default App
