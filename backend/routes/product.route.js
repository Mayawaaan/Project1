import express from 'express';
import Product from '../models/product.model.js';
import mongoose from 'mongoose';
const router = express.Router();
const {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    deleteProducts
} = await import('../controllers/product.controller.js');


router.get('/', getProducts);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/', deleteProducts);
router.delete('/:id', deleteProduct)

export default router;