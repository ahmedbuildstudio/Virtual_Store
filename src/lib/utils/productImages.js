// Temporary: product images are not yet migrated to public folder.
// This file provides placeholder image URLs for each category.
// To restore product images, place your images in public/products/<category>/
// and update the arrays below with the filenames.

const productImages = {
  airpodes: [],
  watches: [],
  camera: [],
  earphones: [],
  Mouse: [],
  televisions: [],
  speakers: [],
  refrigerator: [],
  trimmers: [],
  processor: [],
  printers: [],
  mobiles: [],
};

/**
 * Get images for a specific category
 * @param {string} category - The category name
 * @param {number} limit - Maximum number of images to return (default: 4)
 * @returns {Array} - Array of image URLs
 */
export const getCategoryImages = (category, limit = 4) => {
  const categoryImages = productImages[category] || [];
  return categoryImages.slice(0, limit);
};

/**
 * Get all available categories
 * @returns {Array} - Array of category names
 */
export const getAvailableCategories = () => {
  return Object.keys(productImages);
};

/**
 * Get random images from all categories
 * @param {number} limit - Maximum number of images to return (default: 12)
 * @returns {Array} - Array of objects with url, category, and id
 */
export const getRandomImagesFromAllCategories = (limit = 12) => {
  const allImages = [];

  Object.keys(productImages).forEach(category => {
    const categoryImages = productImages[category];
    categoryImages.forEach((url, index) => {
      allImages.push({
        url,
        category,
        filename: `${category}-${index}`,
        id: `local-${category}-${index}`
      });
    });
  });

  const shuffled = allImages.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, limit);
};

export default productImages;
