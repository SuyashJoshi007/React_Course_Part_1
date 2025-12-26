import React from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import { Outlet } from 'react-router-dom'
function layout() {
  return (
    <>
      <Header/>
        <Outlet/>
      <Footer/>
    </>
  )
}
// The outlet is used to render the child routes and the header and the footer will remain the same ->
export default layout
