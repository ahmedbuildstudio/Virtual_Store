const Product = require('../../models/productModel');

const filterProduct = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, brand, sortBy = 'createdAt', order = 'desc' } = req.body;

    let query = {};

    if (category) {
      query.category = category;
    }

    if (minPrice || maxPrice) {
      query.sellingPrice = {};
      if (minPrice) query.sellingPrice.$gte = minPrice;
      if (maxPrice) query.sellingPrice.$lte = maxPrice;
    }

    if (brand) {
      query.brand = { $regex: brand, $options: 'i' };
    }

    const sortOrder = order === 'asc' ? 1 : -1;
    const sortObj = { [sortBy]: sortOrder };

    const products = await Product.find(query).sort(sortObj);

    return res.status(200).json({
      error: false,
      success: true,
      data: products
    });
  } catch (error) {
    console.error('Filter products error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = filterProduct;

