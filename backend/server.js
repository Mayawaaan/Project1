import express from 'express';
import path from 'path';
import productRoutes from './routes/product.route.js';
import dotenv from 'dotenv';
import { connectDB } from './database/db.js';
// It's best practice to call dotenv.config() at the top of your entry file.
dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/products", productRoutes);
// Connect to the database
connectDB();
const PORT = process.env.PORT || 3000;

const __dirname = path.resolve();

if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '/frontend/dist')));
    app.get(/^(?!\/api).*/, (req, res) => {
        res.sendFile(path.resolve(__dirname,  'frontend', 'dist', 'index.html'));
    });
}



app.listen(PORT, '0.0.0.0', () => {
    console.log('Server is running on http://localhost:' + PORT);
});
//
