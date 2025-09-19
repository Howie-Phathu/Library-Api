import { Request, Response } from 'express';
import { BookService } from '../services/BookService';
import { ValidationError } from '../middleware/errorHandler';

// Get books by author ID
export const getBooksByAuthor = (req: Request, res: Response): void => {
  const authorId = parseInt(req.params.id);
  
  if (isNaN(authorId)) {
    throw new ValidationError('Invalid author ID');
  }

  const books = BookService.getByAuthorId(authorId);
  
  res.status(200).json({
    success: true,
    data: books,
    count: books.length,
    message: 'Books retrieved successfully'
  });
};
