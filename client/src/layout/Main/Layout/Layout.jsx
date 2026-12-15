import React from 'react'
import logo from "../../../assets/logo.png"
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'
function Layout() {
  return (
    <div className='mainLatoutHeader'>
    <Header/>

    <main>
        <Outlet/>
    </main>
    <Footer/>
    </div>
  )
}

export default Layout
