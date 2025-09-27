const express = require('express');
const router = express.Router();

// In-memory seat store
let seats = {
  1: { status: 'available' },
  2: { status: 'available' },
  3: { status: 'available' },
  4: { status: 'available' },
  5: { status: 'available' }
};

let locks = {}; // Track locks { seatId: timeoutId }

// Get all seats
router.get('/seats', (req, res) => {
  res.json(seats);
});

// Lock a seat
router.post('/lock/:id', (req, res) => {
  const seatId = req.params.id;

  if (!seats[seatId]) {
    return res.status(404).json({ message: 'Seat not found' });
  }

  if (seats[seatId].status === 'booked') {
    return res.status(400).json({ message: 'Seat already booked' });
  }

  if (seats[seatId].status === 'locked') {
    return res.status(400).json({ message: 'Seat already locked' });
  }

  // Lock the seat
  seats[seatId].status = 'locked';

  // Auto release lock after 1 min
  locks[seatId] = setTimeout(() => {
    seats[seatId].status = 'available';
    delete locks[seatId];
  }, 60000);

  res.json({ message: `Seat ${seatId} locked successfully. Confirm within 1 minute.` });
});

// Confirm a booking
router.post('/confirm/:id', (req, res) => {
  const seatId = req.params.id;

  if (!seats[seatId]) {
    return res.status(404).json({ message: 'Seat not found' });
  }

  if (seats[seatId].status !== 'locked') {
    return res.status(400).json({ message: 'Seat is not locked and cannot be booked' });
  }

  // Clear lock timer
  clearTimeout(locks[seatId]);
  delete locks[seatId];

  // Mark as booked
  seats[seatId].status = 'booked';
  res.json({ message: `Seat ${seatId} booked successfully!` });
});

module.exports = router;
