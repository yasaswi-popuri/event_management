const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const User = require('../models/User');
dotenv.config();
exports.auth = async (req, res, next) => {
  const token = req.header('x-auth-token') || req.cookies.token;
  if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'jwtsecret');
    req.user = decoded.user;
    req.me = await User.findById(req.user.id).select('-password');
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
exports.adminOnly = (req, res, next) => {
  if (!req.me) return res.status(401).json({ msg: 'Unauthorized' });
  if (req.me.role !== 'admin') return res.status(403).json({ msg: 'Admins only' });
  next();
};
