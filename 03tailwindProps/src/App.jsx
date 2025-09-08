import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './index.css'
import Card from './component/card'



function App() {
  
  const [count, setCount] = useState(0)
  let myObject = {
    Name: "Krishna Pratik",
    Age: 21,
    Address: "India"
  }

  let newArray = [1,2,3,4,5];

  return (
    <>
      <h1 className='bg-green-400 text-black p-4 rounded-xl mb-4'>Tailwind Test</h1>
      <Card userName="Chai aur code" someObject={myObject} btnText="Click Me!"/>
      <Card userName="Krishna Pratik" />
    </>
  )
}

export default App
