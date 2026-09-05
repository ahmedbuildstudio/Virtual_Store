const Product = require('../../models/productModel');

const deleteProductController = async (req, res) => {
  try {
    const { productId, _id } = req.body;

    // Accept both frontend field names (productId) and backend field names (_id)
    const id = productId || _id;

    if (!id) {
      return res.status(400).json({
        error: true,
        message: 'Product ID is required',
        success: false
      });
    }

    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).json({
        error: true,
        message: 'Product not found',
        success: false
      });
    }

    return res.status(200).json({
      error: false,
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    console.error('Delete product error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = deleteProductController;

