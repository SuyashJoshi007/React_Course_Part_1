import React from 'react'

function Background_Changer({color}) {
  return (
    <div className="min-h-screen flex justify-center items-center "
      style={{ backgroundColor: color }}>
      <h1 className="text-3xl font-bold">Hello Suyash 👋</h1>
    </div>
  )
}

export default Background_Changer
