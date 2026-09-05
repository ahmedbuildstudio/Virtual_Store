const jwt = require('jsonwebtoken');
const User = require('../../models/userModel');

const deleteUser = async (req, res) => {
  try {
    const token = req.cookies?.token || req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({
        error: true,
        message: 'Please login first',
        success: false
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');

    if (decoded.role !== 'admin') {
      return res.status(403).json({
        error: true,
        message: 'Access denied. Admin only.',
        success: false
      });
    }

    const { userId } = req.body;

    const user = await User.findByIdAndDelete(userId);
    if (!user) {
      return res.status(404).json({
        error: true,
        message: 'User not found',
        success: false
      });
    }

    return res.status(200).json({
      error: false,
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    console.error('Delete user error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = deleteUser;

