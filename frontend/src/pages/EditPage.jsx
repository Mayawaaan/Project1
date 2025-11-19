import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProductStore } from '../store/product';
import { toast } from 'sonner';

const EditPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products, updateProduct,} = useProductStore();
    const [product, setProduct] = useState({
        name: '',
        price: '',
        image: '',
        description: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const productToEdit = products.find((p) => p._id === id);
        if (productToEdit) {
            setProduct(productToEdit);
            setLoading(false);
        } else {
            // If product is not in the store, maybe it was a direct navigation.
            // You could fetch a single product here if your API supports it.
            // For now, we'll rely on the products already fetched.
            toast.error("Product not found. Redirecting to home.");
            navigate('/');
        }
    }, [id, products, navigate]);

    const handleUpdateProduct = async (e) => {
        e.preventDefault();
        const { success } = await updateProduct(id, product);
        if (success) {
            navigate('/');
        }
    };

    if (loading) {
        return <div className="text-center p-10">Loading product details...</div>;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Edit Product</h1>

            <form onSubmit={handleUpdateProduct} className="space-y-6 bg-white dark:bg-gray-700 p-8 rounded-lg shadow-md">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Product Name</label>
                    <input 
                        type="text" id="name"
                        className="w-full p-3 bg-gray-100 dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-md focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none transition"
                        value={product.name} 
                        onChange={(e) => setProduct({ ...product, name: e.target.value })}
                        required 
                    />
                </div>
                <div>
                    <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Price</label>
                    <input 
                        type="number" id="price"
                        className="w-full p-3 bg-gray-100 dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-md focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none transition" 
                        value={product.price} 
                        onChange={(e) => setProduct({ ...product, price: e.target.value })}
                        required 
                    />
                </div>
                <div>
                    <label htmlFor="image" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Image URL</label>
                    <input 
                        type="text" id="image"
                        className="w-full p-3 bg-gray-100 dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-md focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none transition" 
                        value={product.image} 
                        onChange={(e) => setProduct({ ...product, image: e.target.value })}
                        required 
                    />
                </div>
                <button type="submit" className="w-full font-[helvetica now display] bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white py-3 px-4 rounded-md transition duration-300">
                    Save Changes
                </button>
            </form>
        </div>
    );
};

export default EditPage;