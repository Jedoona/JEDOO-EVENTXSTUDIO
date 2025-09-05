import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { config } from './config.js';

import authRoutes from './src/routes/auth.js';
import eventRoutes from './src/routes/events.js';
import ticketRoutes from './src/routes/tickets.js';
import analyticsRoutes from './src/routes/analytics.js';
import notificationRoutes from './src/routes/notifications.routes.js';

dotenv.config();

const app = express();

app.use(cors({ origin: config.corsOrigin, credentials: true }));
app.use(express.json({ limit: '1mb' }));

app.get('/', (_, res) => res.send('✅ JEDOO EVENTXSTUDIO API is running'));

app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/notifications', notificationRoutes);

const start = async () => {
  try {
    await connectDB();
    app.listen(config.port, () => {
      console.log(`🚀 Server running on http://localhost:${config.port}`);
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err.message);
  }
};

start();