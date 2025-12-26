import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const userName = "suyash Joshi"

  return (
    <>
     <h1>Hello my name is {userName}</h1>
    </>
  )
}
//! The value userName is called a javascript evaluated expression and can only render it and no operation can be performed inside the curly braces {}
export default App
