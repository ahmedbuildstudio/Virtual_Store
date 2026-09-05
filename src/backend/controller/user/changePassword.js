const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../../models/userModel');

const changePassword = async (req, res) => {
  try {
    const token = req.cookies?.token || req.headers.authorization?.replace('Bearer ', '');
    let userId = null;

    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
      userId = decoded._id;
    }

    const { email, oldPassword, newPassword } = req.body;

    if (!newPassword) {
      return res.status(400).json({
        error: true,
        message: 'New password is required',
        success: false
      });
    }

    // Find user by token or email
    let user;
    if (userId) {
      user = await User.findById(userId);
    } else if (email) {
      user = await User.findOne({ email });
    }

    if (!user) {
      return res.status(404).json({
        error: true,
        message: 'User not found',
        success: false
      });
    }

    // If old password provided, verify it
    if (oldPassword) {
      const isMatch = await bcrypt.compare(oldPassword, user.password);
      if (!isMatch) {
        return res.status(400).json({
          error: true,
          message: 'Current password is incorrect',
          success: false
        });
      }
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.updatedAt = new Date();
    await user.save();

    return res.status(200).json({
      error: false,
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    console.error('Change password error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = changePassword;

