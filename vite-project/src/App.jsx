import React from 'react'
import { Routes, Route } from 'react-router'
import Product from './pages/Product'
import Layout from './layout/Layout'
import Home from './pages/Home'


function App() {
  return (
    <>
    <Routes>
      <Route element={<Layout />}>
      <Route index element={<Home/>}/>
      <Route path='product' element={<Product/>}/>
      </Route>
    </Routes>
    </>
  )
}

export default App 