
const Order = require("../models/Order");

// CREATE ORDER
const createOrder = async (req, res) => {
  try {
    const { items, totalAmount, deliveryAddress } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Order items are required.",
      });
    }

    if (!deliveryAddress || !deliveryAddress.trim()) {
      return res.status(400).json({
        message: "Delivery address is required.",
      });
    }

    // Validate and prepare order items
    const orderItems = items.map((item) => {
      const foodId = item.foodId;

      // Accept only valid MongoDB ObjectId strings
      const validFoodId =
        typeof foodId === "string" &&
        /^[a-fA-F0-9]{24}$/.test(foodId);

      return {
        ...(validFoodId ? { foodId } : {}),
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.quantity),
        image: item.image || "",
      };
    });

    // Validate item details
    for (const item of orderItems) {
      if (
        !item.name ||
        !Number.isFinite(item.price) ||
        item.price < 0 ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1
      ) {
        return res.status(400).json({
          message: "Invalid order item details.",
        });
      }
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalAmount: Number(totalAmount),
      deliveryAddress: deliveryAddress.trim(),
      status: "Confirmed",
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully.",
      order,
    });
  } catch (error) {
    console.error("Create order error:", error);

    return res.status(500).json({
      message: error.message || "Failed to place order.",
    });
  }
};

// GET MY ORDERS
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error("Get orders error:", error);

    return res.status(500).json({
      message: "Failed to fetch orders.",
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
};
