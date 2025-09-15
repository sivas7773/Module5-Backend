const Customer = require("../model/CustomerModel");

//crud

const createCustomer = async (req, res) => {
  const { name, address, status } = req.body;
  try {
    if (!name || !address || !status) {
      return res.status(400).json({ message: "Pls enter mandatory fields" });
    }
    const newCustomer = new Customer({ name, address, status });
    await newCustomer.save();
    res.status(201).json({ message: "Customer added" });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

//Get all records

const getCustomers = async (req, res) => {
  try {
    const AllCustomers = await Customer.find();
    res.status(200).json(AllCustomers);
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

const updateCustomers = async (req, res) => {
  try {
    const updatedCustomer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json({ message: "Customer Updated", updatedCustomer });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

const deleteCustomer = async (req, res) => {
  try {
    await Customer.findByIdAndDelete(req.params.id);
    res.status(202).json({ message: "Customer Deleted" });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};
module.exports = {
  createCustomer,
  getCustomers,
  updateCustomers,
  deleteCustomer,
};
