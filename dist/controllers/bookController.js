"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchBooks = exports.deleteBook = exports.updateBook = exports.getBookById = exports.getAllBooks = exports.createBook = void 0;
const BookService_1 = require("../services/BookService");
const errorHandler_1 = require("../middleware/errorHandler");
// Create new book
const createBook = (req, res) => {
    try {
        const bookData = req.body;
        const newBook = BookService_1.BookService.create(bookData);
        res.status(201).json({
            success: true,
            data: newBook,
            message: 'Book created successfully'
        });
    }
    catch (error) {
        if (error instanceof Error) {
            if (error.message === 'Author not found') {
                throw new errorHandler_1.ValidationError('Author not found');
            }
            if (error.message === 'Book with this ISBN already exists') {
                throw new errorHandler_1.ConflictError('Book with this ISBN already exists');
            }
        }
        throw error;
    }
};
exports.createBook = createBook;
// Get all books
const getAllBooks = (req, res) => {
    try {
        const books = BookService_1.BookService.getAll();
        res.status(200).json({
            success: true,
            data: books,
            count: books.length,
            message: 'Books retrieved successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal Server Error',
            message: 'Failed to retrieve books'
        });
    }
};
exports.getAllBooks = getAllBooks;
// Get book by ID
const getBookById = (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        throw new errorHandler_1.ValidationError('Invalid book ID');
    }
    const book = BookService_1.BookService.getById(id);
    if (!book) {
        throw new errorHandler_1.NotFoundError('Book not found');
    }
    res.status(200).json({
        success: true,
        data: book,
        message: 'Book retrieved successfully'
    });
};
exports.getBookById = getBookById;
// Update book
const updateBook = (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        throw new errorHandler_1.ValidationError('Invalid book ID');
    }
    const updateData = req.body;
    try {
        const updatedBook = BookService_1.BookService.update(id, updateData);
        if (!updatedBook) {
            throw new errorHandler_1.NotFoundError('Book not found');
        }
        res.status(200).json({
            success: true,
            data: updatedBook,
            message: 'Book updated successfully'
        });
    }
    catch (error) {
        if (error instanceof Error) {
            if (error.message === 'Author not found') {
                throw new errorHandler_1.ValidationError('Author not found');
            }
            if (error.message === 'Book with this ISBN already exists') {
                throw new errorHandler_1.ConflictError('Book with this ISBN already exists');
            }
        }
        throw error;
    }
};
exports.updateBook = updateBook;
// Delete book
const deleteBook = (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        throw new errorHandler_1.ValidationError('Invalid book ID');
    }
    const deleted = BookService_1.BookService.delete(id);
    if (!deleted) {
        throw new errorHandler_1.NotFoundError('Book not found');
    }
    res.status(200).json({
        success: true,
        message: 'Book deleted successfully'
    });
};
exports.deleteBook = deleteBook;
// Search books
const searchBooks = (req, res) => {
    const { q: query, authorId, year, genre, sortBy, sortOrder, limit, offset } = req.query;
    const authorIdNum = authorId ? parseInt(authorId) : undefined;
    const yearNum = year ? parseInt(year) : undefined;
    const limitNum = limit ? parseInt(limit) : undefined;
    const offsetNum = offset ? parseInt(offset) : undefined;
    if (authorIdNum && isNaN(authorIdNum)) {
        throw new errorHandler_1.ValidationError('Invalid author ID');
    }
    if (yearNum && isNaN(yearNum)) {
        throw new errorHandler_1.ValidationError('Invalid year');
    }
    if (limitNum && (isNaN(limitNum) || limitNum < 1)) {
        throw new errorHandler_1.ValidationError('Invalid limit');
    }
    if (offsetNum && (isNaN(offsetNum) || offsetNum < 0)) {
        throw new errorHandler_1.ValidationError('Invalid offset');
    }
    if (sortBy && !['title', 'year', 'createdAt', 'updatedAt'].includes(sortBy)) {
        throw new errorHandler_1.ValidationError('Invalid sortBy field. Must be one of: title, year, createdAt, updatedAt');
    }
    if (sortOrder && !['asc', 'desc'].includes(sortOrder)) {
        throw new errorHandler_1.ValidationError('Invalid sortOrder. Must be either "asc" or "desc"');
    }
    const books = BookService_1.BookService.search(query, authorIdNum, yearNum, genre, sortBy, sortOrder, limitNum, offsetNum);
    res.status(200).json({
        success: true,
        data: books,
        count: books.length,
        pagination: {
            limit: limitNum,
            offset: offsetNum,
            total: BookService_1.BookService.getCount()
        },
        message: 'Books retrieved successfully'
    });
};
exports.searchBooks = searchBooks;
//# sourceMappingURL=bookController.js.map