const Product = require('../../models/productModel');

const updateProductController = async (req, res) => {
  try {
    // Accept both frontend field names (productName, productImage, brandName)
    // and backend field names (name, images, brand)
    const {
      productId,
      _id,
      name,
      productName,
      category,
      description,
      price,
      sellingPrice,
      brand,
      brandName,
      images,
      productImage,
      stock,
      featured,
      bestSelling,
      showOnHome,
      status
    } = req.body;

    // Use frontend field names as primary, fallback to backend names
    const productNameFinal = name || productName;
    const productImages = images || productImage;
    const productBrand = brand || brandName;

    const id = productId || _id;

    if (!id) {
      return res.status(400).json({
        error: true,
        message: 'Product ID is required',
        success: false
      });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        error: true,
        message: 'Product not found',
        success: false
      });
    }

    // Only update fields that are truthy (not empty string)
    if (productNameFinal) product.name = productNameFinal;
    if (category) product.category = category;
    if (description) product.description = description;
    if (price) product.price = price;
    if (sellingPrice) product.sellingPrice = sellingPrice;
    if (productBrand !== undefined) product.brand = productBrand;
    // Only update images if it's an array (new images uploaded)
    if (Array.isArray(productImages)) product.images = productImages;
    if (stock !== undefined) product.stock = stock;
    if (featured !== undefined) product.featured = featured;
    if (bestSelling !== undefined) product.bestSelling = bestSelling;
    if (showOnHome !== undefined) product.showOnHome = showOnHome;
    if (status !== undefined) product.status = status;
    product.updatedAt = new Date();

    await product.save();

    return res.status(200).json({
      error: false,
      success: true,
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    console.error('Update product error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = updateProductController;
