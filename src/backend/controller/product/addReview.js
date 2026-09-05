const jwt = require('jsonwebtoken');
const Review = require('../../models/reviewModel');
const Product = require('../../models/productModel');
const User = require('../../models/userModel');

const addReview = async (req, res) => {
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
    const { productId, rating, comment } = req.body;

    if (!productId || !rating || !comment) {
      return res.status(400).json({
        error: true,
        message: 'Product ID, rating and comment are required',
        success: false
      });
    }

    const user = await User.findById(decoded._id);
    if (!user) {
      return res.status(404).json({
        error: true,
        message: 'User not found',
        success: false
      });
    }

    const review = new Review({
      productId,
      userId: decoded._id,
      userName: user.name,
      rating,
      comment
    });

    await review.save();

    // Update product rating
    const reviews = await Review.find({ productId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await Product.findByIdAndUpdate(productId, {
      rating: avgRating,
      numReviews: reviews.length
    });

    return res.status(201).json({
      error: false,
      success: true,
      message: 'Review added successfully',
      data: review
    });
  } catch (error) {
    console.error('Add review error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = addReview;

