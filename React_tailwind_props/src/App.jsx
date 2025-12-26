import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card10 from './components/card'

function App() {
  const [count, setCount] = useState(0)
  // Now we can use the props to pass values in the components ->

  let myObj = {
    usename : "Suyash Joshi",
    age : 21,
    skill : "React Developer"
  }
  return (
    <>
      <h1 class="text-3xl font-bold underline">
        Hello world!
      </h1>
      <Card10 channel="chaiAurcode" someObj={myObj}/>
    </>
  )
}

export default App
