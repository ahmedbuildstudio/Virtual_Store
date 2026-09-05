const jwt = require('jsonwebtoken');
const User = require('../../models/userModel');

const updateUser = async (req, res) => {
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
    const { name, email, profilePic } = req.body;

    const user = await User.findById(decoded._id);
    if (!user) {
      return res.status(404).json({
        error: true,
        message: 'User not found',
        success: false
      });
    }

    if (name) user.name = name;
    if (email) user.email = email;
    if (profilePic) user.profilePic = profilePic;
    user.updatedAt = new Date();

    await user.save();

    return res.status(200).json({
      error: false,
      success: true,
      message: 'User updated successfully',
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profilePic: user.profilePic
      }
    });
  } catch (error) {
    console.error('Update user error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = updateUser;

