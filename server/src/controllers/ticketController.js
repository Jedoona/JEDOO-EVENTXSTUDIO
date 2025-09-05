import Ticket from '../models/Ticket.js';

export const myTicketsByToken = async (req, res) => {
  const tickets = await Ticket.find({ userId: req.user?.id }).populate('eventId');
  res.json(tickets);
};

export const ticketsByEmail = async (req, res) => {
  const tickets = await Ticket.find({ userEmail: req.params.email }).populate('eventId');
  res.json(tickets);
};