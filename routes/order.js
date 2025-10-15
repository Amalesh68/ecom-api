const express = require("express");
const Order = require("../models/order");

const orderController = require("../controllers/order");

const router = express.Router();

router.get("/", orderController.getAllOrders);

router.get("/:id", orderController.getOrderById);

router.post("/", orderController.createOrder);

router.patch("/:id", orderController.updateOrder);

router.delete("/:id", orderController.deleteOrder);

module.exports = router;
