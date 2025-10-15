const mongoose = require("mongoose");


const orderLineSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  qty: {
    required: true,
    type: Number,
  },
  unit_price: {
    type: Number,
  },
});

const orderSchema = new mongoose.Schema({
  order_date: {
    required: true,
    type: Date,
    default: Date.now,
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    required: true,
  },
  total_amount: {
    type: Number,
  },
  orders: [orderLineSchema],
});

orderSchema.pre("save", async function (next) {
  // populate products to access their prices
  await this.populate("orders.product", "price");

  let total = 0;

  this.orders.forEach((item) => {
    const price = item.unit_price || (item.product?.price ?? 0);
    total += item.qty * price;
  });

  this.total_amount = total;
  next();
});

module.exports = mongoose.model("Order", orderSchema);
