import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [counter, setCounter] = useState(5);
  let addValue = () => {
    console.log("Value Added", setCounter);
    if(counter>=20){
      alert("Counter cannot exceed 20");
      return;
    }
    else {
      setCounter(prevcounter=> prevcounter + 1);
      // setCounter(prevcounter=> prevcounter + 1);
      // setCounter(prevcounter=> prevcounter + 1);
      // setCounter(prevcounter=> prevcounter + 1);

    }
  };

  let removeValue = () => {
    console.log("Value Removed", setCounter);
    if (counter <= 0) {
      alert("Counter cannot be less than 0");
      return;
    }
    else {
      setCounter(counter - 1);
    }
  };

  return (
    <>
      <h1>Chai Aur React</h1>
      <h2>Counter Value:{counter}</h2>
      <button
        onClick={addValue}>Add Value</button>
      <br />
      <button
        onClick={removeValue}>Remove Value</button>
    </>
  )
}
export default App
