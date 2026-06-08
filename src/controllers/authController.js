const User = require('../models/User');

exports.register = async (req, res) => {
  // Placeholder: Add validation, hashing, and token generation
  try {
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password });
    res.status(201).json({ user: { id: user._id, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  // Placeholder: verify credentials and return JWT
  res.status(501).json({ message: 'Not implemented' });
};
