const express = require('express');
const Product = require('../models/product.model');
const mongoose = require('mongoose');
const router = express.Router();
const {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    deleteProducts
} = require('../controllers/product.controller');


router.get('/', getProducts);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/', deleteProducts);
router.delete('/:id', deleteProduct)

module.exports = router;