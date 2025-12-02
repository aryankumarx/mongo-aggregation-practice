const mongoose = require('mongoose');


const BookSchema = new mongoose.Schema({
   title: String,
   author: {
      type: mongoose.Schema.Types.ObjectId,     //to link it back to a specific author.// isme _id daalni hogi author ki
      ref: 'author'            
   }
});

module.exports = mongoose.model('Book', BookSchema);