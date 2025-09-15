const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    required: true,
    unique: true,
  },
  make: {
    type: String,
    required: true,
    
  },
  colors: {
    type: String,
    enum: ["White", "Metalic Grey", "Metalic Black"],
  },
});
const Product = mongoose.model("Product", productSchema);
module.exports=Product;