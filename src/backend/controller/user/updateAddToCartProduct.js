const jwt = require('jsonwebtoken');
const Cart = require('../../models/cartModel');

const updateAddToCartProduct = async (req, res) => {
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
    const { productId, _id, quantity } = req.body;
    const targetId = productId || _id;

    if (!targetId || quantity === undefined) {
      return res.status(400).json({
        error: true,
        message: 'Product ID or item ID and quantity are required',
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

    const productIndex = cart.products.findIndex(
      p => p.productId.toString() === targetId || p._id.toString() === targetId
    );

    if (productIndex === -1) {
      return res.status(404).json({
        error: true,
        message: 'Product not in cart',
        success: false
      });
    }

    if (quantity <= 0) {
      cart.products.splice(productIndex, 1);
    } else {
      cart.products[productIndex].quantity = quantity;
    }

    await cart.save();

    return res.status(200).json({
      error: false,
      success: true,
      message: 'Cart updated',
      data: cart
    });
  } catch (error) {
    console.error('Update cart error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = updateAddToCartProduct;

