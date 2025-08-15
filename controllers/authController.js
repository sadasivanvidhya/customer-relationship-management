const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const register = async (req, res) => {
  const { username, email, password, role } = req.validatedBody;
  const exists = await User.findOne({ $or: [{ email }, { username }] });
  if (exists) return res.status(400).json({ message: 'User already exists' });

  const passwordHash = await User.hashPassword(password);
  const user = await User.create({ username, email, passwordHash, role });

  const token = generateToken({ id: user._id }, process.env.JWT_SECRET, process.env.JWT_EXPIRES_IN);
  res.status(201).json({
    user: { id: user._id, username: user.username, email: user.email, role: user.role },
    token
  });
};

const login = async (req, res) => {
  const { email, password } = req.validatedBody;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const isMatch = await user.matchPassword(password);
  if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

  const token = generateToken({ id: user._id }, process.env.JWT_SECRET, process.env.JWT_EXPIRES_IN);
  res.json({
    user: { id: user._id, username: user.username, email: user.email, role: user.role },
    token
  });
};

module.exports = { register, login };
