import express from 'express';
import { getConfig, updateConfig } from '../controllers/configController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/').get(getConfig).put(protect, admin, updateConfig);

export default router;
