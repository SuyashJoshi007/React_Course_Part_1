import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import React from 'react'
// The main.jsx file is the entry point of the react application ->

// We can create our own element and render it ->

const reactElement  = React.createElement(
  // The syntax for the createElement is ->
  // Tag, attributes, children
  'h1',
  { id: 'heading', title: 'Hello Heading' },
  'Hello from React!'

)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
