const User = require('../../models/userModel');

const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        error: true,
        message: 'Email and OTP are required',
        success: false
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        error: true,
        message: 'User not found',
        success: false
      });
    }

    if (user.otp !== otp) {
      return res.status(400).json({
        error: true,
        message: 'Invalid OTP',
        success: false
      });
    }

    if (new Date() > user.otpExpiry) {
      return res.status(400).json({
        error: true,
        message: 'OTP has expired',
        success: false
      });
    }

    user.otp = null;
    user.otpExpiry = null;
    user.isVerified = true;
    await user.save();

    return res.status(200).json({
      error: false,
      success: true,
      message: 'OTP verified successfully'
    });
  } catch (error) {
    console.error('Verify OTP error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = verifyOTP;

