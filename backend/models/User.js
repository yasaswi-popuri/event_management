const mongoose = require('mongoose');
const CartItemSchema = new mongoose.Schema({
  venue: { type: mongoose.Schema.Types.ObjectId, ref: 'Venue', required: true },
  quantity: { type: Number, default: 1 },
  priceAtAdded: { type: Number, required: true }
});
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student','staff','admin'], default: 'student' },
  cart: [CartItemSchema],
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('User', UserSchema);
