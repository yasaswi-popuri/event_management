const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const User = require('../models/User');
const Venue = require('../models/Venue');
router.get('/', auth, async (req, res) => {
  try {
    const me = req.me;
    await me.populate('cart.venue', 'name pricePerHour location');
    res.json(me.cart);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});
router.post('/add', auth, async (req, res) => {
  try {
    const { venueId, quantity } = req.body;
    const venue = await Venue.findById(venueId);
    if (!venue) return res.status(404).json({ msg: 'Venue not found' });
    const me = req.me;
    const existing = me.cart.find(ci => ci.venue.toString() === venueId);
    if (existing) {
      existing.quantity += quantity ? parseInt(quantity,10) : 1;
    } else {
      me.cart.push({ venue: venue._id, quantity: quantity ? parseInt(quantity,10) : 1, priceAtAdded: venue.pricePerHour });
    }
    await me.save();
    await me.populate('cart.venue', 'name pricePerHour location');
    res.json(me.cart);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});
router.put('/update', auth, async (req, res) => {
  try {
    const { venueId, quantity } = req.body;
    const me = req.me;
    const item = me.cart.find(ci => ci.venue.toString() === venueId);
    if (!item) return res.status(404).json({ msg: 'Item not in cart' });
    item.quantity = parseInt(quantity,10);
    if (item.quantity <= 0) {
      me.cart = me.cart.filter(ci => ci.venue.toString() !== venueId);
    }
    await me.save();
    await me.populate('cart.venue', 'name pricePerHour location');
    res.json(me.cart);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});
router.delete('/remove/:venueId', auth, async (req, res) => {
  try {
    const me = req.me;
    me.cart = me.cart.filter(ci => ci.venue.toString() !== req.params.venueId);
    await me.save();
    await me.populate('cart.venue', 'name pricePerHour location');
    res.json(me.cart);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});
module.exports = router;
