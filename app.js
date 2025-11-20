// src/app.js
const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();

const productsRoutes = require('./routes/products');
const ordersRoutes = require('./routes/orders');

const app = express();
app.use(bodyParser.json());

app.use('/api/products', productsRoutes);
app.use('/api/orders', ordersRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));