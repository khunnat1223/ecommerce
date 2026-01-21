import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import RootLayout from './Layout/RootLayout'
import Home from './pages/Home'
import Product from './pages/Product'
import ProductDetail from './pages/ProductDetail'
import Contact from './pages/Contact'
import About from './pages/About'

function App() {
  return (
    <>
      <BrowserRouter> 
        <Routes>
          <Route path='/' element={<RootLayout></RootLayout>}>
            <Route index element={<Home></Home>}></Route>
            <Route path='/product' element={<Product></Product>}></Route>
            <Route path='/product/:id' element={<ProductDetail></ProductDetail>}></Route>
            <Route path='/contact' element={<Contact></Contact>}></Route>
            <Route path='/about' element={<About></About>}></Route>

          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
