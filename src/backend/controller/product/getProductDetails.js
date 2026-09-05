const Product = require('../../models/productModel');
const Review = require('../../models/reviewModel');

const getProductDetails = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({
        error: true,
        message: 'Product ID is required',
        success: false
      });
    }

    // Find product first
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        error: true,
        message: 'Product not found',
        success: false
      });
    }

    // Fetch reviews for this product separately
    const reviews = await Review.find({ productId })
      .sort({ createdAt: -1 })
      .lean();

    // Attach reviews to product object
    const productData = product.toObject();
    productData.reviews = reviews;

    return res.status(200).json({
      error: false,
      success: true,
      data: productData
    });
  } catch (error) {
    console.error('Get product details error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = getProductDetails;

