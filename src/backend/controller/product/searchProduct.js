const Product = require('../../models/productModel');

const searchProduct = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        error: true,
        message: 'Search query is required',
        success: false
      });
    }

    const products = await Product.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { brand: { $regex: q, $options: 'i' } }
      ]
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      error: false,
      success: true,
      data: products
    });
  } catch (error) {
    console.error('Search products error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = searchProduct;

