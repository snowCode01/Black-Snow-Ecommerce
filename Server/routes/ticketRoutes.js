import express from 'express';
import { createTicket, getMyTickets } from '../controllers/ticketController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, createTicket);
router.route('/my').get(protect, getMyTickets);

export default router;
