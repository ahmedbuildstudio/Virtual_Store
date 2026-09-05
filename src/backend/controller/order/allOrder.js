const jwt = require('jsonwebtoken');
const Order = require('../../models/orderModel');

const allOrder = async (req, res) => {
  try {
    const token = req.cookies?.token || req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({
        error: true,
        message: 'Please login first',
        success: false
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    let orders;

    if (decoded.role === 'admin') {
      // Admin sees all orders
      orders = await Order.find({}).sort({ createdAt: -1 }).populate('userId', 'name email');
    } else {
      // Regular user sees only their orders
      orders = await Order.find({ userId: decoded._id }).sort({ createdAt: -1 });
    }

    return res.status(200).json({
      error: false,
      success: true,
      data: orders
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = allOrder;

