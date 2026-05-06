const mongoose = require('mongoose');






const productSchema = new mongoose.Schema({


    name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
      default:0
    },
  
  image: {
    type: String,
    required: true
    },
  
    images: [{ type: String, }],

    category: {
     
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Category' 
    },
   
    numberInStock: {
        type: Number,
       
        min: 0,
            max: 1000
    },
    date: {
        type: Date,
        default: Date.now,

    }




})



const Product = mongoose.model('Product', productSchema);
 module.exports= Product;
