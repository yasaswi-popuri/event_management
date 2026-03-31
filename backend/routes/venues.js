const express = require('express');
const router = express.Router();
const Venue = require('../models/Venue');
const { auth, adminOnly } = require('../middleware/auth');
router.get('/', async (req, res) => {
  try {
    const venues = await Venue.find({}).sort({ pricePerHour: 1 });
    res.json(venues);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});
router.get('/:id', async (req, res) => {
  try {
    const venue = await Venue.findById(req.params.id);
    if (!venue) return res.status(404).json({ msg: 'Venue not found' });
    res.json(venue);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});
router.put('/:id', auth, adminOnly, async (req, res) => {
  try {
    let venue = await Venue.findById(req.params.id);
    if (!venue) return res.status(404).json({ msg: 'Venue not found' });
    const { name, description, pricePerHour, capacity, location, available } = req.body;
    venue.name = name ?? venue.name;
    venue.description = description ?? venue.description;
    venue.pricePerHour = pricePerHour ?? venue.pricePerHour;
    venue.capacity = capacity ?? venue.capacity;
    venue.location = location ?? venue.location;
    if (available !== undefined) venue.available = available;
    await venue.save();
    res.json(venue);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});
module.exports = router;
