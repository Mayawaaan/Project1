const Product = require('../models/product.model');
const mongoose = require('mongoose');


const getProducts = async(req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json({ success: true, data: products });
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
const createProduct = async(req, res) => {
    const product = req.body;
    if (!product.name || !product.price || !product.image) {
        return res.status(400).json({ error: 'Name, price, and image are required' });
    }
    const newProduct = new Product(product);

    try {
        await newProduct.save();
        res.status(201).json({ success: true, data: newProduct });
    } catch (error) {
        console.error('Error saving product:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
const updateProduct = async(req, res) => {
    const { id } = req.params;
    const updates = req.body;
    try {
        const updatedProduct = await Product.findByIdAndUpdate(id, updates, { new: true });
        if (!updatedProduct) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.status(200).json({ success: true, data: updatedProduct });
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
const deleteProduct = async(req, res) => {
    const { id } = req.params;
    try {
        const deletedProduct = await Product.findByIdAndDelete(id);
        if (!deletedProduct) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.status(200).json({ success: true, data: deletedProduct });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const deleteProducts = async(req, res) => {
    try {
        await Product.deleteMany({});
        res.status(200).json({ success: true, message: 'All products deleted successfully' });
    } catch (error) {
        console.error('Error deleting all products:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = { getProducts, createProduct, updateProduct, deleteProduct, deleteProducts };