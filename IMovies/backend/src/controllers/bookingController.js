import mongoose from 'mongoose';
import Booking from '../models/Booking.js';
import Movie from '../models/Movie.js';

const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value || '') &&
  value >= new Date().toISOString().slice(0, 10);
export async function availability(req, res) {
  const { movieId, date, showtime } = req.query;
  if (!mongoose.isValidObjectId(movieId) || !validDate(date) || !showtime)
    return res.status(400).json({ message: 'Choose a valid movie, date and showtime.' });
  const bookings = await Booking.find({ movie: movieId, showDate: date, showtime, status: 'confirmed' }).select('seats');
  res.json({ bookedSeats: bookings.flatMap(b => b.seats) });
}
export async function createBooking(req, res) {
  const { movieId, date, showtime, seats } = req.body;
  if (!mongoose.isValidObjectId(movieId) || !validDate(date) || !showtime ||
      !Array.isArray(seats) || seats.length < 1 || seats.length > 8 ||
      seats.some(s => typeof s !== 'string' || !/^[A-F](?:[1-8])$/.test(s)) ||
      new Set(seats).size !== seats.length)
    return res.status(400).json({ message: 'Invalid booking details. Select 1–8 valid seats.' });
  const movie = await Movie.findById(movieId);
  if (!movie) return res.status(404).json({ message: 'Movie not found.' });
  const alreadyBooked = await Booking.find({
    movie: movieId, showDate: date, showtime, status: 'confirmed', seats: { $in: seats }
  });
  if (alreadyBooked.length) return res.status(409).json({ message: 'One or more seats were just booked. Please refresh availability.' });
  try {
    const booking = await Booking.create({
      user: req.user._id, movie: movieId, showDate: date, showtime,
      seats, totalAmount: seats.length * 180
    });
    await booking.populate('movie', 'title poster');
    res.status(201).json({ booking });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'A selected seat is no longer available. Please choose again.' });
    throw error;
  }
}
export async function myBookings(req, res) {
  const bookings = await Booking.find({ user: req.user._id }).populate('movie', 'title poster').sort({ createdAt: -1 });
  res.json({ bookings });
}
export async function cancelBooking(req, res) {
  const booking = await Booking.findOne({ _id: req.params.id, user: req.user._id });
  if (!booking) return res.status(404).json({ message: 'Booking not found.' });
  if (booking.status === 'cancelled') return res.status(400).json({ message: 'Booking is already cancelled.' });
  booking.status = 'cancelled';
  await booking.save();
  res.json({ message: 'Booking cancelled.', booking });
}
