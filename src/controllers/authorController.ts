import { Request, Response } from 'express';
import { AuthorService } from '../services/AuthorService';
import { CreateAuthorData, UpdateAuthorData } from '../models/Author';
import { NotFoundError, ValidationError } from '../middleware/errorHandler';

// Create new author
export const createAuthor = (req: Request, res: Response): void => {
  try {
    const authorData: CreateAuthorData = req.body;
    const newAuthor = AuthorService.create(authorData);
    
    res.status(201).json({
      success: true,
      data: newAuthor,
      message: 'Author created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal Server Error',
      message: 'Failed to create author'
    });
  }
};

// Get all authors
export const getAllAuthors = (req: Request, res: Response): void => {
  try {
    const authors = AuthorService.getAll();
    
    res.status(200).json({
      success: true,
      data: authors,
      count: authors.length,
      message: 'Authors retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal Server Error',
      message: 'Failed to retrieve authors'
    });
  }
};

// Get author by ID
export const getAuthorById = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  
  if (isNaN(id)) {
    throw new ValidationError('Invalid author ID');
  }

  const author = AuthorService.getById(id);
  
  if (!author) {
    throw new NotFoundError('Author not found');
  }

  res.status(200).json({
    success: true,
    data: author,
    message: 'Author retrieved successfully'
  });
};

// Update author
export const updateAuthor = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  
  if (isNaN(id)) {
    throw new ValidationError('Invalid author ID');
  }

  const updateData: UpdateAuthorData = req.body;
  const updatedAuthor = AuthorService.update(id, updateData);
  
  if (!updatedAuthor) {
    throw new NotFoundError('Author not found');
  }

  res.status(200).json({
    success: true,
    data: updatedAuthor,
    message: 'Author updated successfully'
  });
};

// Delete author
export const deleteAuthor = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  
  if (isNaN(id)) {
    throw new ValidationError('Invalid author ID');
  }

  const deleted = AuthorService.delete(id);
  
  if (!deleted) {
    throw new NotFoundError('Author not found');
  }

  res.status(200).json({
    success: true,
    message: 'Author deleted successfully'
  });
};

