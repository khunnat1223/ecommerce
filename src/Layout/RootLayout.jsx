import React from 'react'
import { Outlet } from 'react-router'
import NavTop from '../components/NavTop'
import Footer from '../components/Footer'


function RootLayout() {
  return (
    <>
    <header className='text-center bg-gray-800 text-white py-1 text-sm'>
      🚚 Free shipping on orders over <span className='text-red-500'>50$</span> 🌟
    </header>
    <NavTop></NavTop>
      <Outlet></Outlet>
    <Footer></Footer>
    </>
  )
}

export default RootLayout