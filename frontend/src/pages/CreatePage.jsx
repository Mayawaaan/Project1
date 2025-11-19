import React, { useState } from 'react'
import { useProductStore } from '../store/product';
import { toast } from 'sonner';

const CreatePage = () => {
    const [newProduct, setNewProduct] = useState({
        name: '',
        price: '',
        image: ''
    }); 
    const { createProduct } = useProductStore()
    const handleAddProduct = async(e) => {
        e.preventDefault();
        const { status, message } = await createProduct(newProduct);
        if(status) {
            toast.success(message)
            setNewProduct({
                name: '',
                price: '',
                image: ''
            })
        } else {
            toast.error(message)
        }
        
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Create a New Product</h1>

            <form onSubmit={handleAddProduct} className="space-y-6 bg-white dark:bg-gray-700 p-8 rounded-lg shadow-md">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Product Name</label>
                    <input 
                    type="text" 
                    id="name" 
                    className="w-full p-3 bg-gray-100 dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-md focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none transition"
                    value={newProduct.name} 
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    required />
                </div>
                <div>
                    <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Price</label>
                    <input 
                    type="number"
                    id="price" 
                    className="w-full p-3 bg-gray-100 dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-md focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none transition" 
                    value={newProduct.price} 
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    required />
                </div>
                <div>
                    <label htmlFor="image" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Image URL</label>
                    <input 
                    type="text" 
                    id="image" 
                    className="w-full p-3 bg-gray-100 dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-md focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none transition" 
                    value={newProduct.image} 
                    onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                    required />
                </div>
                <div>
                    <button type="submit" className="w-full font-[helvetica now display] bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white py-3 px-4 rounded-md transition duration-300">
                        Add Product
                    </button>
                </div>
            </form>
        </div>
    )
}

export default CreatePage
