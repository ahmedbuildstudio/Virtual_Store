const getImage = async (req, res) => {
  try {
    return res.status(200).json({
      error: false,
      success: true,
      data: null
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

module.exports = getImage;

