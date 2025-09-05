import Event from '../models/Event.js';
import Ticket from '../models/Ticket.js';
import { buildQrPayload } from '../utils/qrcode.js';

export const listEvents = async (req, res) => {
  const { q, status } = req.query;
  const now = new Date();
  const filter = {};
  if (q) filter.title = { $regex: q, $options: 'i' };
  if (status === 'upcoming') filter.date = { $gte: now };
  if (status === 'closed') filter.date = { $lt: now };

  const events = await Event.find(filter).sort({ date: 1 });
  res.json(events);
};

export const getEvent = async (req, res) => {
  const ev = await Event.findById(req.params.id);
  if (!ev) return res.status(404).json({ message: 'Event not found' });
  res.json(ev);
};

export const createEvent = async (req, res) => {
  const ev = await Event.create(req.body);
  res.status(201).json(ev);
};

export const updateEvent = async (req, res) => {
  const ev = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!ev) return res.status(404).json({ message: 'Event not found' });
  res.json(ev);
};

export const deleteEvent = async (req, res) => {
  const ev = await Event.findByIdAndDelete(req.params.id);
  if (!ev) return res.status(404).json({ message: 'Event not found' });
  res.json({ message: 'Deleted' });
};

export const bookSeat = async (req, res) => {
  const { email, seat } = req.body;
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found' });

  if (event.bookedSeats >= event.totalSeats) {
    return res.status(400).json({ message: 'Sold out' });
  }

  const seatNumber = seat || event.bookedSeats + 1;

  let ticket = await Ticket.create({
    eventId: event._id,
    userId: req.user?.id || null,
    userEmail: email,
    seatNumber,
    qrPayload: 'placeholder'
  });
  ticket.qrPayload = buildQrPayload(ticket);
  await ticket.save();

  event.bookedSeats += 1;
  event.popularity += 1;
  await event.save();

  res.status(201).json({ message: 'Booked successfully', ticket });
};