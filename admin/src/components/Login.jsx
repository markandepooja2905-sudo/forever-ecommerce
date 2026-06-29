import React, { useState } from 'react'
import { backendUrl } from '../App'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = ({ setToken }) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const onSubmitHandler = async(e) => {
        e.preventDefault()
        setLoading(true)
        
        try {
            const response = await axios.post(backendUrl + '/api/users/admin', { email, password })
            
            if(response.data.success) {
                setToken(response.data.token)
                toast.success('Login successful!')
            } else {
                toast.error(response.data.message)
            }
        } catch(error) {
            console.error('Login failed:', error)
            toast.error(error.response?.data?.message || 'Login failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='min-h-screen flex items-center justify-center w-full bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50'>
            <div className='bg-white shadow-2xl rounded-2xl px-10 py-12 max-w-md w-full mx-4'>
                <div className='text-center mb-8'>
                    <div className='w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center'>
                        <svg className='w-10 h-10 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' />
                        </svg>
                    </div>
                    <h1 className='text-3xl font-bold text-gray-800 mb-2'>Admin Portal</h1>
                    <p className='text-gray-500 text-sm'>Sign in to manage your e-commerce platform</p>
                </div>
                
                <form onSubmit={onSubmitHandler} className='space-y-6'>
                    <div>
                        <label className='block text-sm font-semibold text-gray-700 mb-2'>
                            Email Address
                        </label>
                        <div className='relative'>
                            <input 
                                onChange={(e) => setEmail(e.target.value)} 
                                value={email} 
                                className='w-full px-4 py-3 pl-11 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all' 
                                type='email' 
                                placeholder='admin@example.com' 
                                required 
                            />
                            <svg className='w-5 h-5 text-gray-400 absolute left-3 top-3.5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207' />
                            </svg>
                        </div>
                    </div>
                    
                    <div>
                        <label className='block text-sm font-semibold text-gray-700 mb-2'>
                            Password
                        </label>
                        <div className='relative'>
                            <input 
                                onChange={(e) => setPassword(e.target.value)} 
                                value={password} 
                                className='w-full px-4 py-3 pl-11 pr-11 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all' 
                                type={showPassword ? 'text' : 'password'} 
                                placeholder='Enter your password' 
                                required 
                            />
                            <svg className='w-5 h-5 text-gray-400 absolute left-3 top-3.5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' />
                            </svg>
                            <button 
                                type='button' 
                                onClick={() => setShowPassword(!showPassword)}
                                className='absolute right-3 top-3.5 text-gray-400 hover:text-gray-600'
                            >
                                {showPassword ? (
                                    <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21' />
                                    </svg>
                                ) : (
                                    <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 12a3 3 0 11-6 0 3 3 0 016 0z' />
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                    
                    <button 
                        className='w-full py-3.5 rounded-xl text-white font-semibold bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center' 
                        type='submit'
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <svg className='animate-spin -ml-1 mr-3 h-5 w-5 text-white' fill='none' viewBox='0 0 24 24'>
                                    <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                    <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                                </svg>
                                Signing in...
                            </>
                        ) : 'Sign In'}
                    </button>
                </form>
                
                <div className='mt-6 text-center text-xs text-gray-500'>
                    <p>Secure admin access only</p>
                </div>
            </div>
        </div>
    )
}

export default Login
