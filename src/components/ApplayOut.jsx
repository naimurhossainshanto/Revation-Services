import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import HelplineChat from './Helplinechat'
import Footer from './Footer'

const ApplayOut = () => {
  return (
    
    <main className='relative min-h-screen w-screen overflow-x-hidden'>
    <Navbar/>
    <Outlet/>
    
    <HelplineChat/>
    
    </main>

 

    
  )
}

export default ApplayOut