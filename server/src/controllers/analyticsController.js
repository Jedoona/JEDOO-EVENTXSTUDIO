import Event from '../models/Event.js';
import Ticket from '../models/Ticket.js';
import User from '../models/User.js';

export const adminSummary = async (req, res) => {
  const [events, tickets, users] = await Promise.all([
    Event.countDocuments(),
    Ticket.countDocuments({ status: 'valid' }),
    User.countDocuments()
  ]);

  const revenueAgg = await Ticket.aggregate([
    { $match: { status: 'valid' } },
    { $lookup: { from: 'events', localField: 'eventId', foreignField: '_id', as: 'e' } },
    { $unwind: '$e' },
    { $group: { _id: null, total: { $sum: '$e.price' } } }
  ]);
  const revenue = revenueAgg[0]?.total || 0;

  res.json({ totals: { events, ticketsSold: tickets, users, revenue } });
};
