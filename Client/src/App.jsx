/* eslint-disable no-unused-vars */
import { useState } from 'react'
import { useContext } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home/home'
import Signup from './pages/SignUp/signup'
import Login from './pages/Login/login'
import { Toaster } from 'react-hot-toast'
import ProtectedRoute from './components/protectedRoute'


function App() {
  return (
    <>
    <Toaster position='top-center' reverseOrder={false}></Toaster>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={
          <ProtectedRoute> 
            <Home/> 
          </ProtectedRoute>
        } />
        <Route path='/login' element={<Login />}></Route>
        <Route path='/signup' element={<Signup />}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
