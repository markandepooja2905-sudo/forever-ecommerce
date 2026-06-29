import React, { useState } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'

const Add = ({ token }) => {
    const [image1, setImage1] = useState(false)
    const [image2, setImage2] = useState(false)
    const [image3, setImage3] = useState(false)
    const [image4, setImage4] = useState(false)

    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [price, setPrice] = useState('')
    const [category, setCategory] = useState('Men')
    const [subCategory, setSubCategory] = useState('Topwear')
    const [bestseller, setBestseller] = useState(false)
    const [sizes, setSizes] = useState([])
    const [loading, setLoading] = useState(false)

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const formData = new FormData()
            formData.append('name', name)
            formData.append('description', description)
            formData.append('price', price)
            formData.append('category', category)
            formData.append('subCategory', subCategory)
            formData.append('bestseller', bestseller)
            formData.append('sizes', JSON.stringify(sizes))

            image1 && formData.append('image1', image1)
            image2 && formData.append('image2', image2)
            image3 && formData.append('image3', image3)
            image4 && formData.append('image4', image4)

            const response = await axios.post(backendUrl + '/api/product/add', formData, {
                headers: { token }
            })

            if (response.data.success) {
                toast.success(response.data.message)
                setName('')
                setDescription('')
                setPrice('')
                setImage1(false)
                setImage2(false)
                setImage3(false)
                setImage4(false)
                setSizes([])
                setBestseller(false)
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

    return (
        <div className='max-w-5xl'>
            <div className='mb-8'>
                <h1 className='text-3xl font-bold text-gray-800 mb-2'>Add New Product</h1>
                <p className='text-gray-500'>Fill in the details below to add a new product to your store</p>
            </div>

            <form onSubmit={onSubmitHandler} className='space-y-8'>
                {/* Image Upload Section */}
                <div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-6'>
                    <h2 className='text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2'>
                        <svg className='w-5 h-5 text-purple-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' />
                        </svg>
                        Product Images
                    </h2>
                    <p className='text-sm text-gray-500 mb-4'>Upload up to 4 images. First image will be the main product image.</p>
                    
                    <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
                        {[1, 2, 3, 4].map((num) => {
                            const image = eval(`image${num}`)
                            const setImage = eval(`setImage${num}`)
                            
                            return (
                                <label key={num} className='cursor-pointer group'>
                                    <div className='relative aspect-square rounded-xl border-2 border-dashed border-gray-300 hover:border-purple-500 transition-all overflow-hidden bg-gray-50'>
                                        {image ? (
                                            <>
                                                <img 
                                                    src={URL.createObjectURL(image)} 
                                                    alt={`Product ${num}`} 
                                                    className='w-full h-full object-cover'
                                                />
                                                <div className='absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center'>
                                                    <span className='text-white text-sm font-semibold opacity-0 group-hover:opacity-100'>Change</span>
                                                </div>
                                            </>
                                        ) : (
                                            <div className='w-full h-full flex flex-col items-center justify-center'>
                                                <svg className='w-8 h-8 text-gray-400 mb-2' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4' />
                                                </svg>
                                                <span className='text-xs text-gray-500'>Upload Image</span>
                                            </div>
                                        )}
                                    </div>
                                    <input 
                                        type='file' 
                                        id={`image${num}`}
                                        hidden 
                                        onChange={(e) => setImage(e.target.files[0])} 
                                    />
                                </label>
                            )
                        })}
                    </div>
                </div>

                {/* Product Details Section */}
                <div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-6'>
                    <h2 className='text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2'>
                        <svg className='w-5 h-5 text-purple-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
                        </svg>
                        Product Details
                    </h2>
                    
                    <div className='space-y-5'>
                        <div>
                            <label className='block text-sm font-semibold text-gray-700 mb-2'>Product Name</label>
                            <input 
                                type='text' 
                                placeholder='Enter product name' 
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className='w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all'
                                required
                            />
                        </div>

                        <div>
                            <label className='block text-sm font-semibold text-gray-700 mb-2'>Product Description</label>
                            <textarea 
                                placeholder='Write product description here...' 
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows='4'
                                className='w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all resize-none'
                                required
                            />
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>Category</label>
                                <select 
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className='w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all'
                                >
                                    <option value='Men'>Men</option>
                                    <option value='Women'>Women</option>
                                    <option value='Kids'>Kids</option>
                                </select>
                            </div>

                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>Sub Category</label>
                                <select 
                                    value={subCategory}
                                    onChange={(e) => setSubCategory(e.target.value)}
                                    className='w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all'
                                >
                                    <option value='Topwear'>Topwear</option>
                                    <option value='Bottomwear'>Bottomwear</option>
                                    <option value='Winterwear'>Winterwear</option>
                                </select>
                            </div>

                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>Price ($)</label>
                                <input 
                                    type='number' 
                                    placeholder='25' 
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    className='w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all'
                                    required
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sizes Section */}
                <div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-6'>
                    <h2 className='text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2'>
                        <svg className='w-5 h-5 text-purple-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01' />
                        </svg>
                        Product Sizes
                    </h2>
                    
                    <div className='flex flex-wrap gap-3'>
                        {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                            <button
                                key={size}
                                type='button'
                                onClick={() => setSizes(prev => 
                                    prev.includes(size) 
                                        ? prev.filter(item => item !== size)
                                        : [...prev, size]
                                )}
                                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                                    sizes.includes(size)
                                        ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Bestseller Toggle */}
                <div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-6'>
                    <label className='flex items-center justify-between cursor-pointer'>
                        <div className='flex items-center gap-3'>
                            <svg className='w-5 h-5 text-yellow-500' fill='currentColor' viewBox='0 0 20 20'>
                                <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                            </svg>
                            <div>
                                <h2 className='text-lg font-semibold text-gray-800'>Mark as Bestseller</h2>
                                <p className='text-sm text-gray-500'>Featured products get more visibility</p>
                            </div>
                        </div>
                        <div className='relative'>
                            <input 
                                type='checkbox' 
                                checked={bestseller}
                                onChange={() => setBestseller(prev => !prev)}
                                className='sr-only peer'
                            />
                            <div className='w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[""] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-pink-500 peer-checked:to-purple-600'></div>
                        </div>
                    </label>
                </div>

                {/* Submit Button */}
                <button
                    type='submit'
                    disabled={loading}
                    className='w-full py-4 rounded-xl text-white font-semibold bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
                >
                    {loading ? (
                        <>
                            <svg className='animate-spin h-5 w-5' fill='none' viewBox='0 0 24 24'>
                                <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                            </svg>
                            Adding Product...
                        </>
                    ) : (
                        <>
                            <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4' />
                            </svg>
                            Add Product
                        </>
                    )}
                </button>
            </form>
        </div>
    )
}

export default Add
