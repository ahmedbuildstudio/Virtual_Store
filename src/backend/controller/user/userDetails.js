const jwt = require('jsonwebtoken');
const User = require('../../models/userModel');

const userDetailsController = async (req, res) => {
  try {
    // Check if user is authenticated via token in cookie
    const token = req.cookies?.token || req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      res.status(401).json({
        error: true,
        message: 'Please login first',
        success: false
      });
      return;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');

    const user = await User.findById(decoded._id).select('-password');

    if (!user) {
      res.status(404).json({
        error: true,
        message: 'User not found',
        success: false
      });
      return;
    }

    res.status(200).json({
      error: false,
      success: true,
      data: user
    });
  } catch (error) {
    console.error('User details error:', error);
    res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = userDetailsController;

