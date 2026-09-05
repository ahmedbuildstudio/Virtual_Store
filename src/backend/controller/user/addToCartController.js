const jwt = require('jsonwebtoken');
const Cart = require('../../models/cartModel');
const Product = require('../../models/productModel');

const addToCartController = async (req, res) => {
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
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({
        error: true,
        message: 'Product ID is required',
        success: false
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        error: true,
        message: 'Product not found',
        success: false
      });
    }

    let cart = await Cart.findOne({ userId: decoded._id });

    if (!cart) {
      cart = new Cart({
        userId: decoded._id,
        products: [{
          productId: product._id,
          name: product.name,
          price: product.sellingPrice,
          quantity,
          image: product.images?.[0] || ''
        }]
      });
    } else {
      const existingProduct = cart.products.find(
        p => p.productId.toString() === productId
      );

      if (existingProduct) {
        existingProduct.quantity += quantity;
      } else {
        cart.products.push({
          productId: product._id,
          name: product.name,
          price: product.sellingPrice,
          quantity,
          image: product.images?.[0] || ''
        });
      }
    }

    await cart.save();

    return res.status(200).json({
      error: false,
      success: true,
      message: 'Product added to cart',
      data: cart
    });
  } catch (error) {
    console.error('Add to cart error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = addToCartController;

