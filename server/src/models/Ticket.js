import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  userEmail: { type: String, required: true },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  seatNumber: { type: Number, required: true },
  qrPayload: { type: String, required: true },
  status: { type: String, enum: ['valid', 'used', 'cancelled'], default: 'valid' }
}, { timestamps: true });

export default mongoose.model('Ticket', ticketSchema);