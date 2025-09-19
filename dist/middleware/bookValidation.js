"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateBookUpdateData = exports.validateBookData = void 0;
// Validation middleware for book data
const validateBookData = (req, res, next) => {
    const { title, isbn, authorId, publicationYear } = req.body;
    if (!title || typeof title !== 'string' || title.trim().length === 0) {
        res.status(400).json({
            error: 'Validation Error',
            message: 'Title is required and must be a non-empty string'
        });
        return;
    }
    if (!isbn || typeof isbn !== 'string' || isbn.trim().length === 0) {
        res.status(400).json({
            error: 'Validation Error',
            message: 'ISBN is required and must be a non-empty string'
        });
        return;
    }
    if (!authorId || typeof authorId !== 'number' || authorId <= 0) {
        res.status(400).json({
            error: 'Validation Error',
            message: 'Author ID is required and must be a positive number'
        });
        return;
    }
    if (!publicationYear || typeof publicationYear !== 'number' || publicationYear < 1000 || publicationYear > new Date().getFullYear() + 5) {
        res.status(400).json({
            error: 'Validation Error',
            message: 'Publication year is required and must be a valid year'
        });
        return;
    }
    // Clean up the data
    req.body.title = title.trim();
    req.body.isbn = isbn.trim();
    if (req.body.genre) {
        req.body.genre = req.body.genre.trim();
    }
    if (req.body.description) {
        req.body.description = req.body.description.trim();
    }
    next();
};
exports.validateBookData = validateBookData;
// Validation middleware for book updates (allows partial updates)
const validateBookUpdateData = (req, res, next) => {
    const { title, isbn, authorId, publicationYear } = req.body;
    if (title !== undefined && (typeof title !== 'string' || title.trim().length === 0)) {
        res.status(400).json({
            error: 'Validation Error',
            message: 'Title must be a non-empty string'
        });
        return;
    }
    if (isbn !== undefined && (typeof isbn !== 'string' || isbn.trim().length === 0)) {
        res.status(400).json({
            error: 'Validation Error',
            message: 'ISBN must be a non-empty string'
        });
        return;
    }
    if (authorId !== undefined && (typeof authorId !== 'number' || authorId <= 0)) {
        res.status(400).json({
            error: 'Validation Error',
            message: 'Author ID must be a positive number'
        });
        return;
    }
    if (publicationYear !== undefined && (typeof publicationYear !== 'number' || publicationYear < 1000 || publicationYear > new Date().getFullYear() + 5)) {
        res.status(400).json({
            error: 'Validation Error',
            message: 'Publication year must be a valid year'
        });
        return;
    }
    // Clean up the data
    if (req.body.title) {
        req.body.title = req.body.title.trim();
    }
    if (req.body.isbn) {
        req.body.isbn = req.body.isbn.trim();
    }
    if (req.body.genre) {
        req.body.genre = req.body.genre.trim();
    }
    if (req.body.description) {
        req.body.description = req.body.description.trim();
    }
    next();
};
exports.validateBookUpdateData = validateBookUpdateData;
//# sourceMappingURL=bookValidation.js.map