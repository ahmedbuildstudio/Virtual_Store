// Image store will be shared from the API route
let imageStore = new Map();

// Set the image store reference
const setImageStore = (store) => {
  imageStore = store;
};

// Get image by ID controller
const getImageById = async (req, res) => {
  try {
    const imageId = req.params.id || req.query.id;

    if (!imageId) {
      return res.status(400).json({
        error: true,
        success: false,
        message: 'Image ID is required'
      });
    }

    const image = imageStore.get(imageId);

    if (!image) {
      return res.status(404).json({
        error: true,
        success: false,
        message: 'Image not found'
      });
    }

    return res.status(200).json({
      error: false,
      success: true,
      data: image
    });
  } catch (error) {
    console.error('Get image error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = {
  getImageById,
  setImageStore
};

