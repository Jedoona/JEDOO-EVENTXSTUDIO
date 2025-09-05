import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  date: { type: Date, required: true },
  venue: { type: String, required: true },
  price: { type: Number, required: true },
  totalSeats: { type: Number, required: true, min: 1 },
  bookedSeats: { type: Number, default: 0 },
  popularity: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Event', eventSchema);