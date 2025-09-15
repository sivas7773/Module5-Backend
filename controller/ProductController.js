const Product = require("../model/ProductModel");

//crud

const createProduct = async (req, res) => {
  const { title, price, description, make, colors } = req.body;
  try {
    if (!title || !price || !description || !make) {
      return res.status(400).json({ message: "Pls enter mandatory fields" });
    }
    const newProduct = new Product({ title, price, description, make, colors });
    await newProduct.save();
    res.status(201).json({ message: "Product added" });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

//Get all records

const getProducts = async (req, res) => {
  try {
    const Allproducts = await Product.find();
    res.status(200).json(Allproducts);
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

const updateProducts = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json({ message: "Product UPdated" ,updatedProduct});
  } catch (err) {
    res.status(500).json({ message: err });
  }
};


const deleteProduct=async(req,res)=>{
  try{
    await Product.findByIdAndDelete(req.params.id)
    res.status(202).json({message:"Product Deleted"})
  }catch (err) {
    res.status(500).json({ message: err });
  }
}
module.exports = { createProduct, getProducts ,updateProducts,deleteProduct};
