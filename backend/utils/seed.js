const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
dotenv.config();
const connectDB = require('../config/db');
const Venue = require('../models/Venue');
const User = require('../models/User');
(async () => {
  try {
    await connectDB();
    await Venue.deleteMany({});
    await User.deleteMany({});
    const venues = [
      { name: 'Central Seminar Hall', description: 'Large hall with projectors and seating for 200', pricePerHour: 1200, capacity: 200, location: 'Main Building' },
      { name: 'Conference Room A', description: 'Medium conference room with AC', pricePerHour: 800, capacity: 60, location: 'Block B' },
      { name: 'Open Lawn', description: 'Outdoor lawn suitable for events', pricePerHour: 1500, capacity: 500, location: 'Campus Grounds' },
      { name: 'Computer Lab 1', description: 'Lab with 40 workstations', pricePerHour: 600, capacity: 40, location: 'IT Department' },
      { name: 'Auditorium', description: 'Auditorium with stage and lighting', pricePerHour: 2500, capacity: 800, location: 'Auditorium Block' }
    ];
    const created = await Venue.insertMany(venues);
    console.log('Seeded venues:', created.map(v => v.name));
    const adminPass = 'admin123';
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(adminPass, salt);
    const admin = new User({ name: 'Admin User', email: 'admin@example.com', password: hashed, role: 'admin' });
    await admin.save();
    console.log('Admin created: admin@example.com / admin123');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
