const orderService = require("../services/order");

//Get all orders
const getAllOrders = async (req, res) => {
  try {
    const orders = await orderService.getAllOrders();
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error Fetching orders", error });
  }
};

//Get order by id
const getOrderById = async (req, res) => {
  try {
    const order = await orderService.getOrderById(req.params.id);
    res.status(200).json(order);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

//Create a new Order

const createOrder = async (req, res) => {
  try {
    const savedOrder = await orderService.createOrder(req.body);
    res.status(200).json(savedOrder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//update order

const updateOrder = async (req, res) => {
  try {
    const updatedOrder = await orderService.updateOrder(
      req.params.id,
      req.body
    );
    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Delete a order

const deleteOrder = async (req, res) => {
  const id = req.params.id;
  try {
    await orderService.deleteOrder(req.params.id);
    res.status(200).json({ message: "Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
};
