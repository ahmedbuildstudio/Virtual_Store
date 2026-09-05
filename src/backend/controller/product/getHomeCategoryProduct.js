const Product = require('../../models/productModel');

const getHomeCategoryProduct = async (req, res) => {
  try {
    const { category } = req.body;

    if (!category) {
      return res.status(400).json({
        error: true,
        message: 'Category is required',
        success: false
      });
    }

    const products = await Product.find({ category }).sort({ createdAt: -1 }).limit(8);

    return res.status(200).json({
      error: false,
      success: true,
      data: products
    });
  } catch (error) {
    console.error('Get home category products error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = getHomeCategoryProduct;

