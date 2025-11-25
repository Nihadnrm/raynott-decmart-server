const mongoose = require("mongoose");

const orderProductSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true,
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "products",
    required: true,
  },
  name: { type: String, required: true },
  address: { type: String, required: true },
  phone: { type: String, required: true },
  quantity: { type: Number, default: 1, min: 1 },
});

const Orders = mongoose.model("orders", orderProductSchema);
module.exports = Orders;
