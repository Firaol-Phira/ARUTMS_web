import React from 'react'
import bus from "../../assets/bus3.jpg"
import "./Banner.css"
function Banner() {
  return (
    <div className='banner'>
      <div className='image'>
        <img src={bus} alt="" />
      </div>
      <div className='content'>
        <h1>Arsi University Transportation Management System</h1>
      </div>
    </div>
  )
}

export default Banner
