const Review = require('../../models/reviewModel');

const allReviews = async (req, res) => {
  try {
    const { productId } = req.query;

    let query = {};
    if (productId) {
      query.productId = productId;
    }

    const reviews = await Review.find(query).sort({ createdAt: -1 });

    return res.status(200).json({
      error: false,
      success: true,
      data: reviews
    });
  } catch (error) {
    console.error('Get all reviews error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = allReviews;

