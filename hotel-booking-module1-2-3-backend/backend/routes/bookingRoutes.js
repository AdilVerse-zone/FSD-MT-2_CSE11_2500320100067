const express = require('express');
const Booking = require('../models/Booking');
const Room = require('../models/Room');
const Customer = require('../models/Customer');

const router = express.Router();

// Create a room booking
router.post('/', async (req, res, next) => {
  try {
    const { customerId, roomId, checkInDate, checkOutDate, numberOfGuests } = req.body;

    // Validate dates
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    if (isNaN(checkIn.getTime()) || isNaN(checkOut.getTime())) {
      return res.status(400).json({ message: 'Invalid check-in or check-out date' });
    }
    if (checkOut <= checkIn) {
      return res.status(400).json({ message: 'checkOutDate must be after checkInDate' });
    }

    // Check customer exists
    const customer = await Customer.findById(customerId);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    // Check room exists and is Available
    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }
    if (room.status !== 'Available') {
      return res.status(400).json({ message: 'Room is currently under Maintenance' });
    }

    // Check guest capacity
    if (numberOfGuests > room.capacity) {
      return res.status(400).json({
        message: `Number of guests (${numberOfGuests}) exceeds room capacity (${room.capacity})`
      });
    }

    // Check for overlapping confirmed bookings
    const overlapping = await Booking.findOne({
      roomId,
      bookingStatus: 'Confirmed',
      checkInDate: { $lt: checkOut },
      checkOutDate: { $gt: checkIn }
    });
    if (overlapping) {
      return res.status(409).json({
        message: 'Room is already booked for the selected dates'
      });
    }

    // Calculate total amount based on number of nights
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    const totalAmount = nights * room.pricePerNight;

    const booking = await Booking.create({
      customerId,
      roomId,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      numberOfGuests,
      totalAmount,
      bookingStatus: 'Confirmed'
    });

    const populated = await booking.populate(['customerId', 'roomId']);
    res.status(201).json(populated);
  } catch (err) {
    next(err);
  }
});

// Retrieve all bookings
router.get('/', async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate('customerId', 'customerName email phone')
      .populate('roomId', 'roomNumber roomType pricePerNight');
    res.json(bookings);
  } catch (err) {
    next(err);
  }
});

// Retrieve bookings by customer ID
router.get('/customer/:customerId', async (req, res, next) => {
  try {
    const bookings = await Booking.find({ customerId: req.params.customerId })
      .populate('customerId', 'customerName email phone')
      .populate('roomId', 'roomNumber roomType pricePerNight');
    res.json(bookings);
  } catch (err) {
    next(err);
  }
});

// Retrieve booking by ID
router.get('/:id', async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('customerId', 'customerName email phone')
      .populate('roomId', 'roomNumber roomType pricePerNight');
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json(booking);
  } catch (err) {
    next(err);
  }
});

// Cancel a booking
router.put('/:id/cancel', async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    if (booking.bookingStatus === 'Cancelled') {
      return res.status(400).json({ message: 'Booking is already cancelled' });
    }
    booking.bookingStatus = 'Cancelled';
    await booking.save();
    res.json({ message: 'Booking cancelled successfully', booking });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
