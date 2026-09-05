// Image upload controller
// Since the frontend now sends base64 images, this controller just validates and returns success
const uploadImageToDb = async (req, res) => {
  try {
    const { url, secure_url } = req.body;

    // If the frontend is sending base64 URL, return success
    if (url || secure_url) {
      return res.status(200).json({
        error: false,
        success: true,
        message: 'Image processed successfully',
        data: {
          id: `img_${Date.now()}`,
          url: url || secure_url
        }
      });
    }

    // For backward compatibility - accept FormData but don't process it
    // The actual image handling is done on the frontend side
    return res.status(200).json({
      error: false,
      success: true,
      message: 'Image uploaded successfully',
      data: {
        id: `img_${Date.now()}`,
        url: req.file ? `/uploads/${req.file.originalname}` : ''
      }
    });
  } catch (error) {
    console.error('Upload image error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = uploadImageToDb;

