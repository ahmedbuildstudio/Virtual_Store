const jwt = require('jsonwebtoken');
const User = require('../../models/userModel');

const allUsers = async (req, res) => {
  try {
    // Check if user is authenticated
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

    // Only admin can view all users
    if (decoded.role !== 'admin') {
      res.status(403).json({
        error: true,
        message: 'Access denied. Admin only.',
        success: false
      });
      return;
    }

    const users = await User.find({}).select('-password').sort({ createdAt: -1 });

    res.status(200).json({
      error: false,
      success: true,
      data: users
    });
  } catch (error) {
    console.error('All users error:', error);
    res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = allUsers;

