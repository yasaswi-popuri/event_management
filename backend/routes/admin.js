const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const User = require('../models/User');
const Venue = require('../models/Venue');
const Booking = require('../models/Booking');
router.get('/overview', auth, adminOnly, async (req, res) => {
  try {
    const users = await User.countDocuments();
    const venues = await Venue.countDocuments();
    const bookings = await Booking.countDocuments();
    res.json({ users, venues, bookings });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});
module.exports = router;
