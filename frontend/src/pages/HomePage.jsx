import React, { useEffect } from 'react';
import { useProductStore } from '../store/product';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

const ProductCard = ({ product, index, deleteProduct }) => {
    const handleDelete = () => {
        toast('Are you sure you want to delete this product?', {
            action: {
                label: 'Delete',
                onClick: () => deleteProduct(product._id),
            },
            cancel: {
                label: 'Cancel',
            },
        });
    };

    return (
        <div 
            className="bg-white dark:bg-gray-700 rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
        >
            <img src={product.image} alt={product.name} className="w-full h-48 object-cover"/>
            <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white truncate">{product.name}</h2>
                <p className="text-gray-600 dark:text-gray-300 mt-1 text-sm h-10 overflow-hidden">{product.description || 'No description available.'}</p>
                <div className="flex items-center justify-between mt-4">
                    <p className="text-lg font-bold text-gray-800 dark:text-white">₹ {product.price}</p>
                    <div className="flex gap-2">
                        <Link to={`/edit/${product._id}`} className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded transition-colors duration-300">
                            Edit
                        </Link>
                        <button onClick={handleDelete} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition-colors duration-300">
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ProductSkeleton = () => (
    <div className="bg-white dark:bg-gray-700 rounded-lg shadow-md overflow-hidden animate-pulse">
        <div className="w-full h-48 bg-gray-300 dark:bg-gray-600"></div>
        <div className="p-4">
            <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full mb-1"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6 mb-4"></div>
            <div className="flex items-center justify-between">
                <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-1/4"></div>
                <div className="flex gap-2">
                    <div className="h-10 w-20 bg-gray-300 dark:bg-gray-600 rounded"></div>
                    <div className="h-10 w-20 bg-gray-300 dark:bg-gray-600 rounded"></div>
                </div>
            </div>
        </div>
    </div>
);

const HomePage = () => {
    // Assuming your store has products, fetchProducts, and a loading state
    const { products, fetchProducts, loading, deleteProduct, deleteAllProducts } = useProductStore();

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const handleDeleteAll = () => {
        toast('Are you absolutely sure you want to delete ALL products?', {
            action: {
                label: 'Yes, Delete All',
                onClick: () => deleteAllProducts(),
            },
            cancel: {
                label: 'Cancel',
            },
            duration: 5000,
        });
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Our Products</h1>
                {products.length > 0 && !loading && (
                    <button onClick={handleDeleteAll} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors duration-300">
                        Delete All
                    </button>
                )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {loading ? (
                    // Show 8 skeleton loaders while fetching data
                    Array.from({ length: 8 }).map((_, index) => <ProductSkeleton key={index} />)
                ) : products.length > 0 ? (
                    products.map((product, index) => (
                        <ProductCard key={product._id} product={product} index={index} deleteProduct={deleteProduct} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-10">
                        <h2 className="text-2xl font-semibold text-gray-600 dark:text-gray-300">No Products Found</h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-2 mb-6">Get started by adding your first product.</p>
                        <Link to="/create" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 transform hover:scale-105">
                            Create a Product
                        </Link>
                    </div>
                )}
            </div>
        </div>
    )
}

export default HomePage;
