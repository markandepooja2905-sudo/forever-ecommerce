import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'

const Sidebar = () => {
    const frontendUrl = 'http://localhost:5174'
    
    const handleViewStore = () => {
        console.log('Opening frontend store at:', frontendUrl)
        window.open(frontendUrl, '_blank', 'noopener,noreferrer')
    }
    
    const menuItems = [
        {
            path: '/add',
            icon: (
                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4' />
                </svg>
            ),
            label: 'Add Product',
            description: 'Create new item'
        },
        {
            path: '/list',
            icon: (
                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 10h16M4 14h16M4 18h16' />
                </svg>
            ),
            label: 'Products List',
            description: 'View all items'
        },
        {
            path: '/orders',
            icon: (
                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' />
                </svg>
            ),
            label: 'Orders',
            description: 'Manage orders'
        }
    ]

    return (
        <aside className='w-64 min-h-screen bg-white border-r border-gray-200 px-4 py-6'>
            <div className='mb-6'>
                <h2 className='text-xs font-semibold text-gray-400 uppercase tracking-wider px-3'>Navigation</h2>
            </div>
            
            <nav className='space-y-2'>
                {menuItems.map((item, index) => (
                    <NavLink
                        key={index}
                        to={item.path}
                        className={({ isActive }) => `
                            flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300
                            ${isActive 
                                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-purple-200' 
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }
                        `}
                    >
                        <div className='flex-shrink-0'>
                            {item.icon}
                        </div>
                        <div className='flex-1 min-w-0'>
                            <p className='font-semibold text-sm truncate'>{item.label}</p>
                            <p className='text-xs opacity-75 truncate'>{item.description}</p>
                        </div>
                    </NavLink>
                ))}
            </nav>
            
            {/* View Store Link */}
            <div className='mt-6 px-2'>
                <button
                    onClick={handleViewStore}
                    className='flex items-center justify-center gap-2 w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-xl transition-all duration-300 shadow-md hover:shadow-lg font-semibold text-sm'
                >
                    <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 12a3 3 0 11-6 0 3 3 0 016 0z' />
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' />
                    </svg>
                    <span>View Live Store</span>
                    <svg className='w-3 h-3' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14' />
                    </svg>
                </button>
            </div>
            
            <div className='mt-8 px-4 py-4 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl border border-purple-100'>
                <div className='flex items-center gap-2 mb-2'>
                    <svg className='w-5 h-5 text-purple-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
                    </svg>
                    <h3 className='font-semibold text-sm text-gray-800'>Quick Tip</h3>
                </div>
                <p className='text-xs text-gray-600 leading-relaxed'>
                    Click "View Live Store" to see how your products appear to customers.
                </p>
            </div>
        </aside>
    )
}

export default Sidebar
