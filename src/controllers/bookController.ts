import { Request, Response } from 'express';
import { BookService } from '../services/BookService';
import { CreateBookData, UpdateBookData } from '../models/Book';
import { NotFoundError, ConflictError, ValidationError } from '../middleware/errorHandler';

// Create new book
export const createBook = (req: Request, res: Response): void => {
  try {
    const bookData: CreateBookData = req.body;
    const newBook = BookService.create(bookData);
    
    res.status(201).json({
      success: true,
      data: newBook,
      message: 'Book created successfully'
    });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === 'Author not found') {
        throw new ValidationError('Author not found');
      }
      if (error.message === 'Book with this ISBN already exists') {
        throw new ConflictError('Book with this ISBN already exists');
      }
    }
    throw error;
  }
};

// Get all books
export const getAllBooks = (req: Request, res: Response): void => {
  try {
    const books = BookService.getAll();
    
    res.status(200).json({
      success: true,
      data: books,
      count: books.length,
      message: 'Books retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal Server Error',
      message: 'Failed to retrieve books'
    });
  }
};

// Get book by ID
export const getBookById = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  
  if (isNaN(id)) {
    throw new ValidationError('Invalid book ID');
  }

  const book = BookService.getById(id);
  
  if (!book) {
    throw new NotFoundError('Book not found');
  }

  res.status(200).json({
    success: true,
    data: book,
    message: 'Book retrieved successfully'
  });
};

// Update book
export const updateBook = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  
  if (isNaN(id)) {
    throw new ValidationError('Invalid book ID');
  }

  const updateData: UpdateBookData = req.body;
  
  try {
    const updatedBook = BookService.update(id, updateData);
    
    if (!updatedBook) {
      throw new NotFoundError('Book not found');
    }

    res.status(200).json({
      success: true,
      data: updatedBook,
      message: 'Book updated successfully'
    });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === 'Author not found') {
        throw new ValidationError('Author not found');
      }
      if (error.message === 'Book with this ISBN already exists') {
        throw new ConflictError('Book with this ISBN already exists');
      }
    }
    throw error;
  }
};

// Delete book
export const deleteBook = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  
  if (isNaN(id)) {
    throw new ValidationError('Invalid book ID');
  }

  const deleted = BookService.delete(id);
  
  if (!deleted) {
    throw new NotFoundError('Book not found');
  }

  res.status(200).json({
    success: true,
    message: 'Book deleted successfully'
  });
};

// Search books
export const searchBooks = (req: Request, res: Response): void => {
  const { 
    q: query, 
    authorId, 
    year, 
    genre, 
    sortBy, 
    sortOrder, 
    limit, 
    offset 
  } = req.query;
  
  const authorIdNum = authorId ? parseInt(authorId as string) : undefined;
  const yearNum = year ? parseInt(year as string) : undefined;
  const limitNum = limit ? parseInt(limit as string) : undefined;
  const offsetNum = offset ? parseInt(offset as string) : undefined;
  
  if (authorIdNum && isNaN(authorIdNum)) {
    throw new ValidationError('Invalid author ID');
  }
  
  if (yearNum && isNaN(yearNum)) {
    throw new ValidationError('Invalid year');
  }

  if (limitNum && (isNaN(limitNum) || limitNum < 1)) {
    throw new ValidationError('Invalid limit');
  }

  if (offsetNum && (isNaN(offsetNum) || offsetNum < 0)) {
    throw new ValidationError('Invalid offset');
  }

  if (sortBy && !['title', 'year', 'createdAt', 'updatedAt'].includes(sortBy as string)) {
    throw new ValidationError('Invalid sortBy field. Must be one of: title, year, createdAt, updatedAt');
  }

  if (sortOrder && !['asc', 'desc'].includes(sortOrder as string)) {
    throw new ValidationError('Invalid sortOrder. Must be either "asc" or "desc"');
  }

  const books = BookService.search(
    query as string,
    authorIdNum,
    yearNum,
    genre as string,
    sortBy as string,
    sortOrder as 'asc' | 'desc',
    limitNum,
    offsetNum
  );
  
  res.status(200).json({
    success: true,
    data: books,
    count: books.length,
    pagination: {
      limit: limitNum,
      offset: offsetNum,
      total: BookService.getCount()
    },
    message: 'Books retrieved successfully'
  });
};