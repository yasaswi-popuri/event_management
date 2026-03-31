const mongoose = require('mongoose');
const VenueSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  pricePerHour: { type: Number, required: true },
  capacity: { type: Number, default: 50 },
  location: { type: String },
  available: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Venue', VenueSchema);
