const jwt = require('jsonwebtoken');
const Cart = require('../../models/cartModel');

const addToCartViewProduct = async (req, res) => {
  try {
    const token = req.cookies?.token || req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(200).json({
        error: false,
        success: true,
        data: []
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const cart = await Cart.findOne({ userId: decoded._id }).populate('products.productId');

    if (!cart) {
      return res.status(200).json({
        error: false,
        success: true,
        data: []
      });
    }

    return res.status(200).json({
      error: false,
      success: true,
      data: cart.products || []
    });
  } catch (error) {
    console.error('View cart error:', error);
    return res.status(200).json({
      error: false,
      success: true,
      data: []
    });
  }
};

module.exports = addToCartViewProduct;

