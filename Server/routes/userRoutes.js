import express from 'express';
import { getUserProfile, getUsers, deleteUser } from '../controllers/userController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';
import { updateLastSeen } from '../middlewares/lastSeenUpdater.js';

const router = express.Router();

router.route('/').get(protect, admin, getUsers);
router.route('/profile').get(protect, updateLastSeen, getUserProfile);
router.route('/:id').delete(protect, admin, deleteUser);

export default router;
