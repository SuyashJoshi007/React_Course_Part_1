import { useState } from 'react'
import './App.css'
import Background_Changer from './Components/Background_Changer.jsx'

function App() {
  const [color, setColor] = useState('pink');
  const changeColor = (newColor) => {
    setColor(newColor);
  }

  return (
    <>
      <Background_Changer color={color} />

      <div className="flex flex-col items-center gap-2 mt-5">
        <button onClick={() => changeColor('pink')}>Pink</button>
        <button onClick={() => changeColor('yellow')}>Purple</button>
        <button onClick={() => changeColor('blue')}>Blue</button>
        <button onClick={() => changeColor('green')}>Cyan</button>
      </div>
    </>
  )
}

export default App;
