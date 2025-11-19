require('dotenv').config();
const app = require('./src/app');
const { connectDB } = require('./database/db');
const path = require('path');
// Connect to the database
connectDB();
const PORT = process.env.PORT || 3000;

const publicPath = path.join(__dirname, '../frontend/dist');
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(publicPath));
    app.get('*', (req, res) => {
        res.sendFile(path.resolve(publicPath, 'index.html', 'frontend', 'dist'));
    });
}



app.listen(PORT, () => {
    console.log('Server is running on http://localhost:' + PORT);
});
//