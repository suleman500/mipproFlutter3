
require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./config/db');
const api = process.env.API_URL;
//const userModel = require("../model/user_model");
const userRoutes = require('./routers/user_route');
const productRoutes = require('./routers/product_route');
const categoryRoutes = require('./routers/category_route');
app.use(express.json());
connectDB();


const API_URL = process.env.API_URL;
const port = process.env.PORT || 3000;

const MONGO_URL = process.env.MONGO_URL;

app.use(`${API_URL}/users`, userRoutes);
app.use(`${API_URL}/products`, productRoutes);
app.use(`${API_URL}/categories`, categoryRoutes);


app.get('/', (req, res) => {
    res.send('Hello World from Express!');
});



app.listen(port, () => {
    console.log(`Server is running on http://localhost:${process.env.PORT}`);
});
