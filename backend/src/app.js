const express = require('express');
const app = express();
const Product = require('../models/product.model');
const productRoutes = require('../routes/product.route');

app.use(express.json());

app.use("/api/products", productRoutes);

module.exports = app;