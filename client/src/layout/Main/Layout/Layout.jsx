import React from 'react'
import logo from "../../../assets/logo.png"
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'
import "./Layout.css"
function Layout() {
  return (
    <div className='mainLayout'>
    <Header/>

    <main className='mainContent'>
        <Outlet/>
    </main>
    <Footer/>
    </div>
  )
}

export default Layout
