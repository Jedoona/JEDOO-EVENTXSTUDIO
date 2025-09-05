import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Event from './src/models/Event.js';
import User from './src/models/User.js';

dotenv.config();

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected');

    await Event.deleteMany({});
    await User.deleteMany({});

    const admin = await User.create({
      name: 'Admin',
      email: 'admin@eventx.local',
      password: 'admin123',
      role: 'admin'
    });

    const events = await Event.insertMany([
      { title: 'Tech Conference', description: 'Latest in tech', date: new Date(Date.now() + 1000*60*60*24*20), venue: 'Riyadh', price: 150, totalSeats: 200 },
      { title: 'Music Festival', description: 'Live performances', date: new Date(Date.now() + 1000*60*60*24*45), venue: 'Jeddah', price: 80, totalSeats: 500 },
      { title: 'Startup Pitch Night', description: 'Pitch & network', date: new Date(Date.now() + 1000*60*60*24*10), venue: 'Dammam', price: 40, totalSeats: 100 }
    ]);

    console.log('👤 Admin:', admin.email);
    console.log('🎟️ Events:', events.map(e => e.title));
    console.log('✅ Seed complete');
  } catch (e) {
    console.error('❌ Seed error:', e.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

run();