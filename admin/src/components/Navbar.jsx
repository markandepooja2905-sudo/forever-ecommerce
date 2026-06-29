import React from 'react'
import { assets } from '../assets/assets'

const Navbar = ({ setToken }) => {
    // Hardcoded to ensure it works - frontend is on port 5174
    const frontendUrl = 'http://localhost:5174'
    
    const handleViewStore = () => {
        console.log('Opening frontend store at:', frontendUrl)
        window.open(frontendUrl, '_blank', 'noopener,noreferrer')
    }
    
    return (
        <nav className='bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50'>
            <div className='flex items-center justify-between py-4 px-6'>
                <div className='flex items-center gap-3'>
                    <img className='h-10 w-auto' src={assets.logo} alt='Logo' />
                    <div className='hidden md:block'>
                        <h1 className='text-xl font-bold text-gray-800'>Admin Dashboard</h1>
                        <p className='text-xs text-gray-500'>E-Commerce Management</p>
                    </div>
                </div>
                
                <div className='flex items-center gap-4'>
                    {/* View Store Button */}
                    <button
                        onClick={handleViewStore}
                        className='hidden sm:flex items-center gap-2 px-4 py-2.5 bg-white border-2 border-purple-600 text-purple-600 rounded-lg text-sm font-semibold hover:bg-purple-50 transition-all duration-300'
                    >
                        <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' />
                        </svg>
                        <span>View Store</span>
                        <svg className='w-3 h-3' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14' />
                        </svg>
                    </button>

                    <div className='hidden sm:flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-lg'>
                        <div className='w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center'>
                            <span className='text-white text-sm font-semibold'>A</span>
                        </div>
                        <div>
                            <p className='text-sm font-semibold text-gray-800'>Admin</p>
                            <p className='text-xs text-gray-500'>Administrator</p>
                        </div>
                    </div>
                    
                    <button 
                        onClick={() => setToken('')} 
                        className='flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg'
                    >
                        <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1' />
                        </svg>
                        <span className='hidden sm:inline'>Logout</span>
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar