const Order = require("../models/order");

const getAllOrders = async () => {
  return await Order.find()
    .populate({
      path: "customer",
    })
    .populate({
      path: "orders.product",
      populate: [{ path: "brand" }, { path: "category" }],
    });
};

const getOrderById = async (id) => {
  return await Order.findById(id);
};

const createOrder = async (orderData) => {
  const newOrder = new Order(orderData);
  return await newOrder.save();
};

const updateOrder = async (id, orderData) => {
  await Order.findByIdAndUpdate(id, orderData);
  return await Order.findById(id);
};

const deleteOrder = async (id) => {
  return await Order.findByIdAndDelete(id);
};

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
};
