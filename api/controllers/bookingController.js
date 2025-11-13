const Booking = require('../models/Booking');

// Books a place
exports.createBookings = async (req, res) => {
  try {
    const userData = req.user;
    if (!userData) {
      return res.status(401).json({
        message: 'You must be logged in to make a booking',
      });
    }

    const { place, checkIn, checkOut, noOfGuests, numOfGuests, name, phone, price } =
      req.body;

    // Handle both noOfGuests (from frontend) and numOfGuests
    const guests = noOfGuests || numOfGuests;

    // Validate required fields
    if (!place || !checkIn || !checkOut || !name || !phone || !price) {
      return res.status(400).json({
        message: 'Missing required booking information',
        required: ['place', 'checkIn', 'checkOut', 'name', 'phone', 'price'],
      });
    }

    // Validate dates
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    
    if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
      return res.status(400).json({
        message: 'Invalid date format',
      });
    }

    if (checkOutDate <= checkInDate) {
      return res.status(400).json({
        message: 'Check-out date must be after check-in date',
      });
    }

    const booking = await Booking.create({
      user: userData.id,
      place,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      numOfGuests: guests || 1,
      name,
      phone,
      price,
    });

    res.status(200).json({
      booking,
      success: true,
    });
  } catch (err) {
    console.error('Booking error:', err);
    res.status(500).json({
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
  }
};

// Returns user specific bookings
exports.getBookings = async (req, res) => {
  try {
    const userData = req.user;
    if (!userData) {
      return res
        .status(401)
        .json({ error: 'You are not authorized to access this page!' });
    }

    const booking = await Booking.find({ user: userData.id }).populate('place')

    res
      .status(200).json({ booking, success: true })


  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: 'Internal server error',
      error: err,
    });
  }
};

// Returns previously visited places (completed bookings)
exports.getPreviouslyVisited = async (req, res) => {
  try {
    const userData = req.user;
    if (!userData) {
      return res
        .status(401)
        .json({ error: 'You are not authorized to access this page!' });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Find bookings where checkOut date is in the past
    const pastBookings = await Booking.find({
      user: userData.id,
      checkOut: { $lt: today }
    }).populate('place');

    // Extract unique places from past bookings
    const visitedPlacesMap = new Map();
    pastBookings.forEach(booking => {
      if (booking.place && !visitedPlacesMap.has(booking.place._id.toString())) {
        visitedPlacesMap.set(booking.place._id.toString(), booking.place);
      }
    });

    const visitedPlaces = Array.from(visitedPlacesMap.values());

    res.status(200).json({ 
      places: visitedPlaces, 
      success: true 
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: 'Internal server error',
      error: err,
    });
  }
};
