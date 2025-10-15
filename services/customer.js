const customerRepository = require("../repositories/customer");

const getAllCustomers = async () => {
  return await customerRepository.getAllCustomers();
};

const getCustomerById = async (id) => {
  const customer = await customerRepository.getCustomerById(id);
  if (!customer) {
    throw new Error("Customer Not Found");
  }
  return customer;
};

const createCustomer = async (customerData) => {
  return await customerRepository.createCustomer(customerData);
};

const updateCustomer = async (id, customerData) => {
  return await customerRepository.updateCustomer(id, customerData);
};

const deleteCustomer = async (id) => {
  return await customerRepository.deleteCustomer(id);
};

module.exports = {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
};
