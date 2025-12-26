import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { preconnect } from "react-dom";

function App() {
  let [count, setCount] = useState(0);
  const addValue = () => {
    count = count + 1;
    if (count > 10) {
      count = 10;
    }
    // This will not update the value by 4 in the ui we need to do the following ->
    // setCount(count)
    // setCount(count)
    // setCount(count)
    // setCount(count)

    const subValue = () => {
      // We get a callback in the setCount function which gives the previous value of the state ->
      setCount((prevCounter) => prevCounter + 1);
      setCount((prevCounter) => prevCounter + 1);
      setCount((prevCounter) => prevCounter + 1);
      setCount((prevCounter) => prevCounter + 1);
      setCount((prevCounter) => prevCounter + 1);
    };
    count = count - 1;
    if (count < 0) {
      count = 0;
    }
      setCount(count);
  };
  // The value will be reflected in the UI but the value of counter will not be changed as the component is not re rendered
  // To make it work we have to use the useState hook ->
  // The hooks are used to manage the state in the functional components ->
  return (
    <>
      <h1>Hello Suyash Joshi Here</h1>
      <h2>Counter value here : {count}</h2>
      <button onClick={addValue}>Increase</button>
      <button onClick={subValue}>Decrease</button>
    </>
  );
}

export default App;
