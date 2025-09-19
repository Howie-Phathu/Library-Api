import { Router } from 'express';
import {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBooks
} from '../controllers/bookController';
import { validateBookData, validateBookUpdateData } from '../middleware/bookValidation';

const router = Router();

// Book routes
router.post('/', validateBookData, createBook);
router.get('/', searchBooks); // This handles both listing and searching
router.get('/:id', getBookById);
router.put('/:id', validateBookUpdateData, updateBook);
router.delete('/:id', deleteBook);

export default router;