
import "./App.css";
import { useState } from "react";






function App() {
const [ count, setCount] = useState(10);


  
  function increment(){
   setCount(count+5)
  }
  function decrement() {
    setCount(count-5)
  }
  return (
    <>
    <h1>today we have make an increment and decrement counter</h1>
    <p>zeeshan ali</p>
    {count}
    <button onClick={increment}>increment</button>
    <button onClick={decrement}>Decrement</button>
    </>
  );
}

export default App;