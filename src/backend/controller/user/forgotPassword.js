const User = require('../../models/userModel');

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        error: true,
        message: 'Email is required',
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

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    user.otp = otp;
    user.otpExpiry = otpExpiry;
    await user.save();

    // In production, send email with OTP
    console.log(`OTP for ${email}: ${otp}`);

    return res.status(200).json({
      error: false,
      success: true,
      message: 'OTP sent to your email',
      data: { email, otp }
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    return res.status(500).json({
      error: true,
      message: error.message || 'Internal server error',
      success: false
    });
  }
};

module.exports = forgotPassword;

