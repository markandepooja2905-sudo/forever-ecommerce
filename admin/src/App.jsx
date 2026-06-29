import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import { Routes, Route, Navigate } from 'react-router-dom'
import Add from './pages/Add'
import List from './pages/List'
import Orders from './pages/Orders'
import { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './components/Login'
import { useEffect } from 'react'


export const backendUrl = import.meta.env.VITE_BACKEND_URL

const App = () => {
  
  const [token, setToken] = useState(localStorage.getItem('token')? localStorage.getItem('token') :'');
  
  useEffect(() => {
    localStorage.setItem('token', token);
  },[token])


  return (
    <div className='bg-gray-50 min-h-screen'>
      <ToastContainer />
      { token === ""
      ? <Login setToken={setToken} />
    :  <>
      <Navbar setToken={setToken} />
      <div className='flex min-h-screen bg-gray-50'>
        <Sidebar />
        <main className='flex-1 p-8 overflow-auto'>
          <Routes>
            <Route path='/' element={<Navigate to='/add' replace />} />
            <Route path='/add' element={<Add token={token} />} />
            <Route path='/list' element={<List token={token} />} />
            <Route path='/orders' element={<Orders token={token} />} />
          </Routes>
        </main>
      </div>
    </>

    }
    </div>
  )
}

export default App
