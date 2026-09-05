const Product = require('../../models/productModel');

const getBestSellingProduct = async (req, res) => {
  try {
    const products = await Product.find({ bestSelling: true }).sort({ createdAt: -1 }).limit(8);

    return res.status(200).json({
      error: false,
      success: true,
      data: products
    });
  } catch (error) {
    console.error('Get best selling products error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = getBestSellingProduct;

