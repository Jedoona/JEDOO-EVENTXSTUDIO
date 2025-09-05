import { Router } from 'express';
import { auth, isAdmin } from '../middleware/auth.js';
import { listEvents, getEvent, createEvent, updateEvent, deleteEvent, bookSeat } from '../controllers/eventController.js';

const router = Router();

// Public browse
router.get('/', listEvents);
router.get('/:id', getEvent);

// Admin CRUD
router.post('/', auth, isAdmin, createEvent);
router.put('/:id', auth, isAdmin, updateEvent);
router.delete('/:id', auth, isAdmin, deleteEvent);

// Booking (allows guests by email OR logged-in users)
router.post('/:id/book', bookSeat);

export default router;