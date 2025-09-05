import { Router } from 'express';
import { auth, isAdmin } from '../middleware/auth.js';
import { adminSummary } from '../controllers/analyticsController.js';

const router = Router();
router.get('/summary', auth, isAdmin, adminSummary);
export default router;