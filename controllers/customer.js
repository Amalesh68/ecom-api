const customerService = require("../services/customer");

//Get all customers
const getAllCustomers = async (req, res) => {
  try {
    const customers = await customerService.getAllCustomers();
    res.status(200).json(customers);
  } catch (error) {
    res.status(500).json({ message: "Error Fetching customers", error });
  }
};

//Get customer by id
const getCustomerById = async (req, res) => {
  try {
    const customer = await customerService.getCustomerById(req.params.id);
    res.status(200).json(customer);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

//Create a new Customer

const createCustomer = async (req, res) => {
  try {
    const savedCustomer = await customerService.createCustomer(req.body);
    res.status(200).json(savedCustomer);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//update customer

const updateCustomer = async (req, res) => {
  try {
    const updatedCustomer = await customerService.updateCustomer(
      req.params.id,
      req.body
    );
    res.status(200).json(updatedCustomer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Delete a customer

const deleteCustomer = async (req, res) => {
  const id = req.params.id;
  try {
    await customerService.deleteCustomer(req.params.id);
    res.status(200).json({ message: "Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
module.exports = {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
};
