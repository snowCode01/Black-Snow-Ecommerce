import express from 'express';
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct, uploadProductImage } from '../controllers/productController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';
import { upload } from '../middlewares/uploadMiddleware.js';

const router = express.Router();

router.route('/').get(getProducts).post(protect, admin, createProduct);
router.post('/upload', protect, admin, upload.array('images', 4), uploadProductImage);
router.route('/:id')
  .get(getProductById)
  .put(protect, admin, updateProduct)
  .delete(protect, admin, deleteProduct);

export default router;
