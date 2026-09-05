const Product = require('../../models/productModel');
const fs = require('fs');
const path = require('path');

// Read actual image files from the media folder to get correct paths
function getMediaFiles() {
  const mediaDir = path.join(__dirname, '../../../build/static/media');
  try {
    const files = fs.readdirSync(mediaDir);
    return files;
  } catch (e) {
    console.log('Could not read media folder:', e.message);
    return [];
  }
}

// Extract base name from file (remove hash and extension)
function getProductName(filename) {
  // Remove hash pattern: anything between .[hash] and extension
  const cleaned = filename
    .replace(/\s*\d+\.[a-f0-9]+\.(webp|jpg|png)$/, '') // Remove number and hash
    .trim();
  return cleaned;
}

// Group files by product category
function groupImagesByCategory(files) {
  const groups = {};

  files.forEach(file => {
    const name = getProductName(file);
    const ext = file.split('.').pop();
    const cleanName = name.replace(/[^a-zA-Z0-9\s]/g, '').trim();

    if (!groups[cleanName]) {
      groups[cleanName] = [];
    }
    groups[cleanName].push(`/static/media/${file}`); // Next.js serves from public/
  });

  return groups;
}

// Categorize products based on keywords
function categorizeProduct(name, images) {
  const n = name.toLowerCase();

  if (n.includes('airdopes') || n.includes('immortal') || n.includes('t-rebel')) return { category: 'airpodes', brand: 'boAt' };
  if (n.includes('rockerz')) return { category: 'earphones', brand: 'boAt' };
  if (n.includes('stone')) return { category: 'speakers', brand: 'boAt' };
  if (n.includes('wave call') || n.includes('storm') || n.includes('primia') || n.includes('xtend') || n.includes('chrono') || n.includes('vertex')) return { category: 'watches', brand: 'boAt' };
  if (n.includes('lg ') && (n.includes('cm') || n.includes('inch'))) return { category: 'televisions', brand: 'LG' };
  if (n.includes('oled') && n.includes('lg')) return { category: 'televisions', brand: 'LG' };
  if (n.includes('mi ') || n.includes('xiaomi')) return { category: 'televisions', brand: 'Xiaomi' };
  if (n.includes('motorola')) return { category: 'televisions', brand: 'Motorola' };
  if (n.includes('oneplus')) return { category: 'televisions', brand: 'OnePlus' };
  if (n.includes('panasonic')) return { category: 'televisions', brand: 'Panasonic' };
  if (n.includes('samsung') && n.includes('galaxy')) return { category: 'mobile', brand: 'Samsung' };
  if (n.includes('samsung') && n.includes('cm')) return { category: 'televisions', brand: 'Samsung' };
  if (n.includes('sansui')) return { category: 'televisions', brand: 'Sansui' };
  if (n.includes('iffalcon') || n.includes('tcl')) return { category: 'televisions', brand: 'iFFALCON' };
  if (n.includes('realme')) return { category: 'televisions', brand: 'realme' };
  if (n.includes('canon') && !n.includes('pixma')) return { category: 'camera', brand: 'Canon' };
  if (n.includes('sony') && !n.includes('alpha')) return { category: 'camera', brand: 'Sony' };
  if (n.includes('nikon')) return { category: 'camera', brand: 'Nikon' };
  if (n.includes('fujifilm') || n.includes('instax')) return { category: 'camera', brand: 'Fujifilm' };
  if (n.includes('cp plus') || n.includes('cctv')) return { category: 'camera', brand: 'CP PLUS' };
  if (n.includes('sjcam') || n.includes('gopro')) return { category: 'camera', brand: 'GoPro' };
  if (n.includes('hp') && n.includes('deskjet')) return { category: 'printers', brand: 'HP' };
  if (n.includes('canon') && n.includes('pixma')) return { category: 'printers', brand: 'Canon' };
  if (n.includes('epson')) return { category: 'printers', brand: 'Epson' };
  if (n.includes('brother')) return { category: 'printers', brand: 'Brother' };
  if (n.includes('samsung') && (n.includes('l') === false) && (n.includes('double') || n.includes('door') || n.includes('refrigerator'))) return { category: 'refrigerator', brand: 'Samsung' };
  if (n.includes('whirlpool') && n.includes('l')) return { category: 'refrigerator', brand: 'Whirlpool' };
  if (n.includes('godrej') && n.includes('l')) return { category: 'refrigerator', brand: 'Godrej' };
  if (n.includes('haier') && n.includes('l')) return { category: 'refrigerator', brand: 'Haier' };
  if (n.includes('logitech')) return { category: 'Mouse', brand: 'Logitech' };
  if (n.includes('hp') && n.includes('wireless') && n.includes('mouse')) return { category: 'Mouse', brand: 'HP' };
  if (n.includes('dell') && n.includes('wm118')) return { category: 'Mouse', brand: 'Dell' };
  if (n.includes('boAt') && (n.includes('trrt') || n.includes('trimmer'))) return { category: 'trimmers', brand: 'boAt' };
  if (n.includes('philips') && n.includes('trimmer')) return { category: 'trimmers', brand: 'Philips' };
  if (n.includes('syska') && n.includes('trimmer')) return { category: 'trimmers', brand: 'Syska' };
  if (n.includes('amd') && n.includes('ryzen')) return { category: 'processor', brand: 'AMD' };
  if (n.includes('intel') && n.includes('core')) return { category: 'processor', brand: 'Intel' };

  return { category: 'other', brand: 'Generic' };
}

// Generate pricing based on category
function generatePricing(category, name, numImages) {
  const prices = {
    airpodes: { min: 799, max: 8999, base: 2999 },
    earphones: { min: 799, max: 5999, base: 2499 },
    televisions: { min: 14999, max: 199999, base: 49999 },
    mobile: { min: 12499, max: 89999, base: 24999 },
    watches: { min: 2499, max: 7999, base: 3999 },
    speakers: { min: 999, max: 7999, base: 2999 },
    trimmers: { min: 799, max: 1999, base: 1299 },
    camera: { min: 4999, max: 149995, base: 44990 },
    printers: { min: 4999, max: 19999, base: 12999 },
    refrigerator: { min: 19490, max: 89990, base: 35999 },
    Mouse: { min: 349, max: 2999, base: 1299 },
    processor: { min: 14999, max: 69999, base: 29999 }
  };

  const priceRange = prices[category] || { min: 999, max: 49999, base: 5999 };

  // Determine original price (higher) and selling price (discounted)
  const originalPrice = Math.floor(Math.random() * (priceRange.max - priceRange.min)) + priceRange.min;
  const discountPercent = Math.floor(Math.random() * 35) + 20; // 20-55% discount
  const sellingPrice = Math.floor(originalPrice * (1 - discountPercent / 100));

  return { price: originalPrice, sellingPrice };
}

async function seedProductsController(req, res) {
  try {
    // Connect DB
    await require('../../config/db')();

    // Delete ALL existing products first (no duplicates)
    const deleteResult = await Product.deleteMany({});
    console.log(`Deleted ${deleteResult.deletedCount || 0} existing products`);

    // Get all media files
    const files = getMediaFiles();
    console.log(`Found ${files.length} media files`);

    // Group files by product name
    const grouped = groupImagesByCategory(files);
    console.log(`Grouped into ${Object.keys(grouped).length} unique products`);

    // Create product objects
    const productsToInsert = Object.entries(grouped).map(([name, images]) => {
      const cat = categorizeProduct(name, images);
      const { price, sellingPrice } = generatePricing(cat.category, name, images.length);

      return {
        name: name,
        category: cat.category,
        brand: cat.brand,
        price: price,
        sellingPrice: sellingPrice,
        description: `${cat.brand} ${name} - Premium quality electronics product`,
        images: images.slice(0, 4), // Max 4 images per product
        stock: Math.floor(Math.random() * 50) + 10,
        featured: images.length >= 4,
        bestSelling: images.length >= 3,
        status: 'In Stock',
        showOnHome: images.length >= 3,
        rating: 0,
        numReviews: 0
      };
    });

    console.log(`Seeding ${productsToInsert.length} products...`);

    // Insert all products
    const result = await Product.insertMany(productsToInsert);

    console.log(`Successfully seeded ${result.length} products!`);

    res.status(200).json({
      success: true,
      message: `Successfully seeded ${result.length} unique products with correct images`,
      data: { count: result.length }
    });
  } catch (error) {
    console.error('Seed error:', error);
    res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
}

module.exports = seedProductsController;

