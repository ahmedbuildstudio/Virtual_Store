const jwt = require('jsonwebtoken');
const Cart = require('../../models/cartModel');

const countAddToCartProduct = async (req, res) => {
  try {
    const token = req.cookies?.token || req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(200).json({
        error: false,
        success: true,
        data: { count: 0 }
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const cart = await Cart.findOne({ userId: decoded._id });

    const count = cart ? cart.products.reduce((sum, p) => sum + p.quantity, 0) : 0;

    return res.status(200).json({
      error: false,
      success: true,
      data: { count }
    });
  } catch (error) {
    console.error('Count cart error:', error);
    return res.status(200).json({
      error: false,
      success: true,
      data: { count: 0 }
    });
  }
};

module.exports = countAddToCartProduct;

