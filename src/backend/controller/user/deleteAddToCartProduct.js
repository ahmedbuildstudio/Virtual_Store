const jwt = require('jsonwebtoken');
const Cart = require('../../models/cartModel');

const deleteAddToCartProduct = async (req, res) => {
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
    const { productId, _id } = req.body;
    const targetId = productId || _id;

    if (!targetId) {
      return res.status(400).json({
        error: true,
        message: 'Product ID or item ID is required',
        success: false
      });
    }

    const cart = await Cart.findOne({ userId: decoded._id });

    if (!cart) {
      return res.status(404).json({
        error: true,
        message: 'Cart not found',
        success: false
      });
    }

    cart.products = cart.products.filter(
      p => p.productId.toString() !== targetId && p._id.toString() !== targetId
    );

    await cart.save();

    return res.status(200).json({
      error: false,
      success: true,
      message: 'Product removed from cart',
      data: cart
    });
  } catch (error) {
    console.error('Delete from cart error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = deleteAddToCartProduct;

