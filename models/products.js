const mongoose = require('mongoose');

//schema
const ProductSchemea = mongoose.Schema({
   name: String,
   category: String,
   price: Number,
   inStock: Boolean,
   tags: [String]
})

module.exports = mongoose.model('products', ProductSchemea);