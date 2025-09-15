const express = require("express");
const { createCustomer,getCustomers ,updateCustomers, deleteCustomer} = require("../controller/CustomerController");

const router = express.Router();
router.post("/", createCustomer);
router.get("/",getCustomers);
router.put("/:id",updateCustomers)
router.delete("/:id",deleteCustomer)
module.exports = router;
