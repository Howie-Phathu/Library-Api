import { Request, Response, NextFunction } from 'express';

// Logger middleware
export const logger = (req: Request, res: Response, next: NextFunction): void => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
};

// Basic validation middleware for author data
export const validateAuthorData = (req: Request, res: Response, next: NextFunction): void => {
  const { name, email } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    res.status(400).json({
      error: 'Validation Error',
      message: 'Name is required and must be a non-empty string'
    });
    return;
  }

  if (!email || typeof email !== 'string' || email.trim().length === 0) {
    res.status(400).json({
      error: 'Validation Error',
      message: 'Email is required and must be a non-empty string'
    });
    return;
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    res.status(400).json({
      error: 'Validation Error',
      message: 'Email must be a valid email address'
    });
    return;
  }

  // Clean up the data
  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  if (req.body.bio) {
    req.body.bio = req.body.bio.trim();
  }

  next();
};

