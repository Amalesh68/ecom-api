const orderRepository = require("../repositories/order");

const getAllOrders = async () => {
  return await orderRepository.getAllOrders();
};

const getOrderById = async (id) => {
  const order = await orderRepository.getOrderById(id);
  if (!order) {
    throw new Error("Order Not Found");
  }
  return order;
};

const createOrder = async (orderData) => {
  return await orderRepository.createOrder(orderData);
};

const updateOrder = async (id, orderData) => {
  return await orderRepository.updateOrder(id, orderData);
};

const deleteOrder = async (id) => {
  return await orderRepository.deleteOrder(id);
};

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
};
