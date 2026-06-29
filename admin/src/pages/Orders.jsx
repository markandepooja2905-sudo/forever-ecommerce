import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const Orders = ({ token }) => {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchAllOrders = async () => {
        if (!token) return

        try {
            const response = await axios.post(
                backendUrl + '/api/order/list',
                {},
                { headers: { token } }
            )
            if (response.data.success) {
                setOrders(response.data.orders.reverse())
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.error(error)
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    const statusHandler = async (event, orderId) => {
        try {
            const response = await axios.post(
                backendUrl + '/api/order/status',
                { orderId, status: event.target.value },
                { headers: { token } }
            )
            if (response.data.success) {
                toast.success('Order status updated')
                await fetchAllOrders()
            }
        } catch (error) {
            console.error(error)
            toast.error(error.message)
        }
    }

    useEffect(() => {
        fetchAllOrders()
    }, [token])

    const getStatusColor = (status) => {
        const colors = {
            'Order Placed': 'bg-blue-100 text-blue-800',
            'Packing': 'bg-yellow-100 text-yellow-800',
            'Shipped': 'bg-purple-100 text-purple-800',
            'Out for delivery': 'bg-orange-100 text-orange-800',
            'Delivered': 'bg-green-100 text-green-800'
        }
        return colors[status] || 'bg-gray-100 text-gray-800'
    }

    return (
        <div className='max-w-7xl'>
            <div className='mb-8'>
                <h1 className='text-3xl font-bold text-gray-800 mb-2'>Order Management</h1>
                <p className='text-gray-500'>Track and manage all customer orders</p>
            </div>

            {loading ? (
                <div className='flex items-center justify-center py-20'>
                    <svg className='animate-spin h-10 w-10 text-purple-600' fill='none' viewBox='0 0 24 24'>
                        <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                        <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                    </svg>
                </div>
            ) : orders.length === 0 ? (
                <div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-20 text-center'>
                    <img src={assets.parcel_icon} alt='No orders' className='w-20 h-20 mx-auto mb-4 opacity-50' />
                    <p className='text-gray-500 text-lg'>No orders yet</p>
                    <p className='text-gray-400 text-sm mt-2'>Orders will appear here once customers make purchases</p>
                </div>
            ) : (
                <div className='space-y-4'>
                    {orders.map((order, index) => (
                        <div key={index} className='bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow'>
                            <div className='flex items-start justify-between mb-4'>
                                <div className='flex items-center gap-3'>
                                    <div className='w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center'>
                                        <img src={assets.parcel_icon} alt='' className='w-6 h-6' />
                                    </div>
                                    <div>
                                        <p className='font-semibold text-gray-800'>Order #{order._id.slice(-8)}</p>
                                        <p className='text-sm text-gray-500'>{new Date(order.date).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <span className={`px-4 py-2 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                                    {order.status}
                                </span>
                            </div>

                            <div className='grid md:grid-cols-2 gap-6 mb-6'>
                                {/* Customer Info */}
                                <div className='space-y-3'>
                                    <h3 className='font-semibold text-gray-800 flex items-center gap-2'>
                                        <svg className='w-5 h-5 text-purple-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' />
                                        </svg>
                                        Customer Details
                                    </h3>
                                    <div className='bg-gray-50 rounded-lg p-4 space-y-2'>
                                        <p className='text-sm'><span className='font-semibold text-gray-700'>Name:</span> {order.address.firstName} {order.address.lastName}</p>
                                        <p className='text-sm'><span className='font-semibold text-gray-700'>Email:</span> {order.address.email}</p>
                                        <p className='text-sm'><span className='font-semibold text-gray-700'>Phone:</span> {order.address.phone}</p>
                                    </div>
                                </div>

                                {/* Delivery Address */}
                                <div className='space-y-3'>
                                    <h3 className='font-semibold text-gray-800 flex items-center gap-2'>
                                        <svg className='w-5 h-5 text-purple-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' />
                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 11a3 3 0 11-6 0 3 3 0 016 0z' />
                                        </svg>
                                        Delivery Address
                                    </h3>
                                    <div className='bg-gray-50 rounded-lg p-4'>
                                        <p className='text-sm text-gray-700'>
                                            {order.address.street}, {order.address.city},<br />
                                            {order.address.state} - {order.address.zipcode},<br />
                                            {order.address.country}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Order Items */}
                            <div className='mb-6'>
                                <h3 className='font-semibold text-gray-800 mb-3 flex items-center gap-2'>
                                    <svg className='w-5 h-5 text-purple-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' />
                                    </svg>
                                    Order Items ({order.items.length})
                                </h3>
                                <div className='space-y-2'>
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className='flex items-center gap-4 bg-gray-50 rounded-lg p-3'>
                                            <img src={item.image[0]} alt='' className='w-16 h-16 rounded-lg object-cover border border-gray-200' />
                                            <div className='flex-1'>
                                                <p className='font-semibold text-gray-800'>{item.name}</p>
                                                <p className='text-sm text-gray-500'>Size: {item.size} | Qty: {item.quantity}</p>
                                            </div>
                                            <p className='font-bold text-gray-800'>${item.price}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Order Summary & Actions */}
                            <div className='flex items-center justify-between pt-6 border-t border-gray-200'>
                                <div className='space-y-1'>
                                    <p className='text-sm text-gray-600'>Payment Method: <span className='font-semibold'>{order.paymentMethod}</span></p>
                                    <p className='text-sm text-gray-600'>Payment Status: 
                                        <span className={`ml-2 px-2 py-1 rounded text-xs font-semibold ${
                                            order.payment ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                        }`}>
                                            {order.payment ? 'Paid' : 'Pending'}
                                        </span>
                                    </p>
                                    <p className='text-lg font-bold text-gray-800'>Total Amount: ${order.amount}</p>
                                </div>

                                <div className='flex items-center gap-3'>
                                    <label className='text-sm font-semibold text-gray-700'>Update Status:</label>
                                    <select
                                        onChange={(e) => statusHandler(e, order._id)}
                                        value={order.status}
                                        className='px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none font-semibold text-sm'
                                    >
                                        <option value='Order Placed'>Order Placed</option>
                                        <option value='Packing'>Packing</option>
                                        <option value='Shipped'>Shipped</option>
                                        <option value='Out for delivery'>Out for delivery</option>
                                        <option value='Delivered'>Delivered</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Summary Stats */}
            {!loading && orders.length > 0 && (
                <div className='mt-6 grid grid-cols-1 md:grid-cols-4 gap-4'>
                    <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-4'>
                        <p className='text-sm text-gray-600 mb-1'>Total Orders</p>
                        <p className='text-2xl font-bold text-gray-800'>{orders.length}</p>
                    </div>
                    <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-4'>
                        <p className='text-sm text-gray-600 mb-1'>Pending</p>
                        <p className='text-2xl font-bold text-yellow-600'>{orders.filter(o => o.status === 'Order Placed').length}</p>
                    </div>
                    <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-4'>
                        <p className='text-sm text-gray-600 mb-1'>Shipped</p>
                        <p className='text-2xl font-bold text-purple-600'>{orders.filter(o => o.status === 'Shipped').length}</p>
                    </div>
                    <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-4'>
                        <p className='text-sm text-gray-600 mb-1'>Delivered</p>
                        <p className='text-2xl font-bold text-green-600'>{orders.filter(o => o.status === 'Delivered').length}</p>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Orders
