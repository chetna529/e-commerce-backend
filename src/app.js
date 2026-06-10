// Express app configuration
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const authRoutes =require('./routes/auth.routes');
const categoryRoutes =require('./routes/category.routes');  
const productRoutes =require('./routes/product.routes');
const addressRoutes = require('./routes/address.routes');
const cartRoutes = require('./routes/cart.routes');
const orderRoutes = require('./routes/order.routes');
const app = express();

app.use(express.json());

app.use(cors());

app.use(helmet());

app.use(morgan('dev'));

app.use(('/api/auth'), authRoutes);

app.use('/api/categories',categoryRoutes);

app.use('/api/products',productRoutes);

app.use('/api/addresses', addressRoutes);

app.use('/api/cart',cartRoutes);

app.use('/api/orders',orderRoutes);
module.exports = app;