const jwt = require('jsonwebtoken');
const Review = require('../../models/reviewModel');

const deleteReview = async (req, res) => {
  try {
    const token = req.cookies?.token || req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({
        error: true,
        message: 'Please login first',
        success: false
      });
    }

    jwt.verify(token, process.env.JWT_SECRET || 'secret');

    const { reviewId } = req.body;

    if (!reviewId) {
      return res.status(400).json({
        error: true,
        message: 'Review ID is required',
        success: false
      });
    }

    const review = await Review.findByIdAndDelete(reviewId);
    if (!review) {
      return res.status(404).json({
        error: true,
        message: 'Review not found',
        success: false
      });
    }

    return res.status(200).json({
      error: false,
      success: true,
      message: 'Review deleted successfully'
    });
  } catch (error) {
    console.error('Delete review error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = deleteReview;

