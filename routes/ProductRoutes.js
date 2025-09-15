const express = require("express");
const {
  createProduct,
  getProducts,
  updateProducts,
  deleteProduct,
} = require("../controller/ProductController");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");


router.post("/",authMiddleware(["Seller"]), createProduct); 
//router.get("/",authMiddleware(), getProducts); //only after login

router.get("/", getProducts); //access to all even without login
router.put("/:id",authMiddleware(["Seller"]), updateProducts);
router.delete("/:id",authMiddleware(["Seller"]), deleteProduct);
module.exports = router;
