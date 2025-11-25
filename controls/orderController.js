const Orders = require("../modals/ordersModal");

// CREATE ORDER
exports.createOrder = async (req, res) => {
  try {
    const userId = req.payload;
    const { productId, name, address, phone, quantity } = req.body;

    if (!productId || !name || !address || !phone) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const newOrder = new Orders({
        userId,
      productId,
      name,
      address,
      phone,
      quantity: quantity || 1,
    });

    const savedOrder = await newOrder.save();

    res.status(201).json({
      message: "Order placed successfully",
      order: savedOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// GET ALL ORDERS
exports.getOrders = async (req, res) => {
  try {
    const userId = req.payload;
    const orders = await Orders.find({userId}).populate("productId");
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Orders.find().populate("productId");
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};


