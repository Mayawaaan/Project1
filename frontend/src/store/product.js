import { create } from "zustand";
import { toast } from "sonner";
export const useProductStore = create((set) => ({
    products: [],
    loading: false,
    setProducts: (products) => set({ products }),
    fetchProducts: async() => {
        set({ loading: true });
        try {
            const res = await fetch('/api/products');
            if (!res.ok) throw new Error('Failed to fetch products');
            const data = await res.json();
            set({ products: data.data });
        } catch (error) {
            console.error("Error fetching products:", error);
            set({ products: [] }); // Clear products on error
        } finally {
            set({ loading: false });
        }
    },
    createProduct: async(newProduct) => {
        if (!newProduct.name || !newProduct.price || !newProduct.image) {
            return { status: 'error', message: 'All fields are required.' }
        }
        const res = await fetch('/api/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newProduct),

        })
        const data = await res.json();
        set((state) => ({ products: [...state.products, data.data] }));
        return {
            status: 'success',
            message: 'Product created successfully.',
        }

    },
    deleteProduct: async(productId) => {
        try {
            const res = await fetch(`/api/products/${productId}`, {
                method: 'DELETE',
            });

            if (!res.ok) throw new Error('Failed to delete product');

            set((state) => ({
                products: state.products.filter((p) => p._id !== productId)
            }));
            toast.success('Product deleted successfully');
            return { success: true };

        } catch (error) {
            console.error("Error deleting product:", error);
            toast.error(error.message || 'Failed to delete product');
            return { success: false };
        }
    },
    updateProduct: async(productId, updates) => {
        try {
            const res = await fetch(`/api/products/${productId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updates),
            });

            if (!res.ok) throw new Error('Failed to update product');

            const { data: updatedProduct } = await res.json();

            set((state) => ({
                products: state.products.map((p) => p._id === productId ? updatedProduct : p)
            }));
            toast.success('Product updated successfully');
            return { success: true, data: updatedProduct };
        } catch (error) {
            console.error("Error updating product:", error);
            toast.error(error.message || 'Failed to update product');
            return { success: false };
        }
    },
    deleteAllProducts: async() => {
        try {
            const res = await fetch('/api/products', {
                method: 'DELETE',
            });

            if (!res.ok) throw new Error('Failed to delete all products');

            set({ products: [] });
            toast.success('All products have been deleted.');
            return { success: true };

        } catch (error) {
            console.error("Error deleting all products:", error);
            toast.error(error.message || 'Failed to delete all products');
            return { success: false };
        }
    }
}));