const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');

dotenv.config();

const app = express();
connectDB();


app.use(cors({
    origin: 'http://localhost:3000'
}));
app.use(express.json());


app.use('/auth', authRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);


const PORT = process.env.PORT  || 5000;
app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`);
})