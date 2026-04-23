import { Router } from 'express';
import { 
  listProducts, 
  getProductById, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} from '../controllers/ProductController.js';
import { authenticate, isAdmin } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', authenticate, listProducts);
router.get('/:id', authenticate, getProductById);

router.post('/', authenticate, isAdmin, createProduct);
router.put('/:id', authenticate, isAdmin, updateProduct);
router.delete('/:id', authenticate, isAdmin, deleteProduct);

export default router;
