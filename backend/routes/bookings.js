const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const Booking = require('../models/Booking');
const Venue = require('../models/Venue');
router.post('/create', auth, async (req, res) => {
  try {
    const { venueId, date, hours } = req.body;
    const venue = await Venue.findById(venueId);
    if (!venue) return res.status(404).json({ msg: 'Venue not found' });
    const totalPrice = venue.pricePerHour * Number(hours);
    const booking = new Booking({ user: req.user.id, venue: venue._id, date: new Date(date), hours: Number(hours), totalPrice });
    await booking.save();
    res.json(booking);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});
router.get('/my', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate('venue', 'name location');
    res.json(bookings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});
router.get('/', auth, adminOnly, async (req, res) => {
  try {
    const bookings = await Booking.find().populate('user', 'name email').populate('venue', 'name location');
    res.json(bookings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});
router.put('/:id', auth, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ msg: 'Booking not found' });
    booking.status = status || booking.status;
    await booking.save();
    res.json(booking);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});
module.exports = router;
