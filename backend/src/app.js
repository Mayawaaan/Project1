import express from 'express';
import productRoutes from './routes/product.route.js';
import mongoose from 'mongoose';
const app = express();


app.use(express.json());

app.use("/api/products", productRoutes);

module.exports = app;