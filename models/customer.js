const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema({

  houseNumber: {
    type: Number,
    required: true,
  },
  street: {
    type: String,
    required: true,
  },

  city: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    required: true,
  },
  postalCode: {
    type: Number,
    required: true,
  },
});

const customerSchema = new mongoose.Schema({
  name: {
    required: true,
    type: String,
  },
  email: {
    required: true,
    type: String,
  },
  address: [addressSchema],
});
module.exports = mongoose.model("Customer", customerSchema);
