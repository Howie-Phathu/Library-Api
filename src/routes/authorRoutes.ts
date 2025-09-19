import { Router } from 'express';
import {
  createAuthor,
  getAllAuthors,
  getAuthorById,
  updateAuthor,
  deleteAuthor
} from '../controllers/authorController';
import { getBooksByAuthor } from '../controllers/authorBookController';
import { validateAuthorData } from '../middleware/validation';

const router = Router();

// Author routes
router.post('/', validateAuthorData, createAuthor);
router.get('/', getAllAuthors);
router.get('/:id', getAuthorById);
router.get('/:id/books', getBooksByAuthor);
router.put('/:id', validateAuthorData, updateAuthor);
router.delete('/:id', deleteAuthor);

export default router;

