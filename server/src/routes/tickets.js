import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { myTicketsByToken, ticketsByEmail } from '../controllers/ticketController.js';

const router = Router();
router.get('/my', auth, myTicketsByToken);
router.get('/email/:email', ticketsByEmail);
export default router;