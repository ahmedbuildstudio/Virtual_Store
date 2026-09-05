const jwt = require('jsonwebtoken');
const Order = require('../../models/orderModel');
const Cart = require('../../models/cartModel');

const placeOrderController = async (req, res) => {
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
    const { address: rawAddress, shippingDetails, paymentMethod: rawPaymentMethod, paymentDetails, products: bodyProducts, totalAmount: bodyTotalAmount } = req.body;

    // Resolve address from either address or shippingDetails format
    const address = rawAddress || (shippingDetails ? {
      name: shippingDetails.fullName || shippingDetails.name || '',
      phone: shippingDetails.phoneNumber || shippingDetails.phone || '',
      addressLine1: shippingDetails.addressLine1 || '',
      addressLine2: shippingDetails.addressLine2 || '',
      city: shippingDetails.city || '',
      state: shippingDetails.state || '',
      pincode: shippingDetails.pinCode || shippingDetails.pincode || '',
    } : null);

    if (!address || (!address.name && !address.fullName) || (!address.phone && !address.phoneNumber)) {
      return res.status(400).json({
        error: true,
        message: 'Complete address with name and phone number is required',
        success: false
      });
    }

    const paymentMethod = rawPaymentMethod || (paymentDetails?.payment_method_type?.[0]) || 'COD';

    // Get products from cart or request body
    const cart = await Cart.findOne({ userId: decoded._id });
    let orderProducts = [];

    if (bodyProducts && Array.isArray(bodyProducts) && bodyProducts.length > 0) {
      orderProducts = bodyProducts;
    } else if (cart && cart.products && cart.products.length > 0) {
      orderProducts = cart.products;
    }

    if (orderProducts.length === 0) {
      return res.status(400).json({
        error: true,
        message: 'Cart or order products list is empty',
        success: false
      });
    }

    const totalAmount = bodyTotalAmount || orderProducts.reduce(
      (sum, p) => sum + (p.price || 0) * (p.quantity || 1), 0
    );

    const order = new Order({
      userId: decoded._id,
      products: orderProducts,
      totalAmount,
      address,
      paymentMethod,
      paymentStatus: (paymentMethod === 'COD' || paymentMethod === 'card' || paymentMethod === 'upi') ? 'pending' : 'paid',
      orderStatus: 'pending'
    });

    await order.save();

    // Clear cart after order if cart existed
    if (cart) {
      cart.products = [];
      await cart.save();
    }

    return res.status(201).json({
      error: false,
      success: true,
      message: 'Order placed successfully',
      data: order
    });
  } catch (error) {
    console.error('Place order error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = placeOrderController;

