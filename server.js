require('dotenv').config(); 
const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/product-routes');
const bookRoutes = require('./routes/book-routes');
const app = express();
const PORT = process.env.PORT || 3000;


// Middleware
app.use(express.json());

// DB Connection
mongoose.connect(process.env.MONGO_URL)
   .then(() => console.log('MongoDB connected successfully'))
   .catch((err) => console.error('Connection failed:', err));
   


// Routes
app.use('/products', productRoutes);
app.use('/reference',bookRoutes);

app.listen(PORT, () => {
   console.log(`Server is running on port ${PORT}`);
});