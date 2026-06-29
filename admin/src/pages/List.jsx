import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'

const List = ({ token }) => {
    const [list, setList] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')

    const fetchList = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/product/list')
            if (response.data.success) {
                setList(response.data.products.reverse())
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

    const removeProduct = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return

        try {
            const response = await axios.post(
                backendUrl + '/api/product/remove',
                { id },
                { headers: { token } }
            )

            if (response.data.success) {
                toast.success(response.data.message)
                await fetchList()
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.error(error)
            toast.error(error.message)
        }
    }

    useEffect(() => {
        fetchList()
    }, [])

    const filteredList = list.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className='max-w-7xl'>
            <div className='mb-8'>
                <h1 className='text-3xl font-bold text-gray-800 mb-2'>Products List</h1>
                <p className='text-gray-500'>Manage all your products in one place</p>
            </div>

            {/* Search Bar */}
            <div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-4 mb-6'>
                <div className='relative'>
                    <input
                        type='text'
                        placeholder='Search products by name or category...'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className='w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all'
                    />
                    <svg className='w-5 h-5 text-gray-400 absolute left-4 top-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' />
                    </svg>
                </div>
            </div>

            {/* Products Table */}
            <div className='bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden'>
                {loading ? (
                    <div className='flex items-center justify-center py-20'>
                        <svg className='animate-spin h-10 w-10 text-purple-600' fill='none' viewBox='0 0 24 24'>
                            <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                            <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                        </svg>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className='text-center py-20'>
                        <svg className='w-16 h-16 text-gray-300 mx-auto mb-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4' />
                        </svg>
                        <p className='text-gray-500 text-lg'>No products found</p>
                        <p className='text-gray-400 text-sm mt-2'>Try adjusting your search or add a new product</p>
                    </div>
                ) : (
                    <div className='overflow-x-auto'>
                        <table className='w-full'>
                            <thead className='bg-gray-50 border-b border-gray-200'>
                                <tr>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>Product</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>Category</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>Price</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>Sizes</th>
                                    <th className='px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider'>Status</th>
                                    <th className='px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider'>Action</th>
                                </tr>
                            </thead>
                            <tbody className='divide-y divide-gray-200'>
                                {filteredList.map((item, index) => (
                                    <tr key={index} className='hover:bg-gray-50 transition-colors'>
                                        <td className='px-6 py-4'>
                                            <div className='flex items-center gap-4'>
                                                <img
                                                    src={item.image[0]}
                                                    alt={item.name}
                                                    className='w-16 h-16 rounded-lg object-cover border border-gray-200'
                                                />
                                                <div>
                                                    <p className='font-semibold text-gray-800'>{item.name}</p>
                                                    <p className='text-sm text-gray-500 line-clamp-1'>{item.description}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='px-6 py-4'>
                                            <div>
                                                <span className='inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800'>
                                                    {item.category}
                                                </span>
                                                <p className='text-xs text-gray-500 mt-1'>{item.subCategory}</p>
                                            </div>
                                        </td>
                                        <td className='px-6 py-4'>
                                            <p className='font-bold text-gray-800'>${item.price}</p>
                                        </td>
                                        <td className='px-6 py-4'>
                                            <div className='flex gap-1 flex-wrap'>
                                                {item.sizes.map((size, idx) => (
                                                    <span key={idx} className='px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded'>
                                                        {size}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                        <td className='px-6 py-4 text-center'>
                                            {item.bestseller ? (
                                                <span className='inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800'>
                                                    <svg className='w-3 h-3' fill='currentColor' viewBox='0 0 20 20'>
                                                        <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                                                    </svg>
                                                    Bestseller
                                                </span>
                                            ) : (
                                                <span className='inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600'>
                                                    Regular
                                                </span>
                                            )}
                                        </td>
                                        <td className='px-6 py-4 text-center'>
                                            <button
                                                onClick={() => removeProduct(item._id)}
                                                className='inline-flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-all font-semibold text-sm'
                                            >
                                                <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' />
                                                </svg>
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Stats Footer */}
                {!loading && filteredList.length > 0 && (
                    <div className='bg-gray-50 px-6 py-4 border-t border-gray-200'>
                        <p className='text-sm text-gray-600'>
                            Showing <span className='font-semibold'>{filteredList.length}</span> of <span className='font-semibold'>{list.length}</span> products
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default List
