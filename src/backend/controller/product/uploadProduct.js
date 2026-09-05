const Product = require('../../models/productModel');

const UploadProductController = async (req, res) => {
  try {
    // Accept both frontend field names (productName, productImage, brandName)
    // and backend field names (name, images, brand)
    const {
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
    const productImages = images || productImage || [];
    const productBrand = brand || brandName || '';

    if (!productNameFinal || !category || !description || !price || !sellingPrice) {
      return res.status(400).json({
        error: true,
        message: 'Name, category, description, price and selling price are required',
        success: false
      });
    }

    const product = new Product({
      name: productNameFinal,
      category,
      description,
      price,
      sellingPrice,
      brand: productBrand,
      images: productImages,
      stock: stock || 0,
      featured: featured || false,
      bestSelling: bestSelling || false,
      showOnHome: showOnHome || false,
      status: status || 'In Stock'
    });

    await product.save();

    return res.status(201).json({
      error: false,
      success: true,
      message: 'Product uploaded successfully',
      data: product
    });
  } catch (error) {
    console.error('Upload product error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = UploadProductController;

