"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAuthor = exports.updateAuthor = exports.getAuthorById = exports.getAllAuthors = exports.createAuthor = void 0;
const AuthorService_1 = require("../services/AuthorService");
const errorHandler_1 = require("../middleware/errorHandler");
// Create new author
const createAuthor = (req, res) => {
    try {
        const authorData = req.body;
        const newAuthor = AuthorService_1.AuthorService.create(authorData);
        res.status(201).json({
            success: true,
            data: newAuthor,
            message: 'Author created successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal Server Error',
            message: 'Failed to create author'
        });
    }
};
exports.createAuthor = createAuthor;
// Get all authors
const getAllAuthors = (req, res) => {
    try {
        const authors = AuthorService_1.AuthorService.getAll();
        res.status(200).json({
            success: true,
            data: authors,
            count: authors.length,
            message: 'Authors retrieved successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal Server Error',
            message: 'Failed to retrieve authors'
        });
    }
};
exports.getAllAuthors = getAllAuthors;
// Get author by ID
const getAuthorById = (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        throw new errorHandler_1.ValidationError('Invalid author ID');
    }
    const author = AuthorService_1.AuthorService.getById(id);
    if (!author) {
        throw new errorHandler_1.NotFoundError('Author not found');
    }
    res.status(200).json({
        success: true,
        data: author,
        message: 'Author retrieved successfully'
    });
};
exports.getAuthorById = getAuthorById;
// Update author
const updateAuthor = (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        throw new errorHandler_1.ValidationError('Invalid author ID');
    }
    const updateData = req.body;
    const updatedAuthor = AuthorService_1.AuthorService.update(id, updateData);
    if (!updatedAuthor) {
        throw new errorHandler_1.NotFoundError('Author not found');
    }
    res.status(200).json({
        success: true,
        data: updatedAuthor,
        message: 'Author updated successfully'
    });
};
exports.updateAuthor = updateAuthor;
// Delete author
const deleteAuthor = (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        throw new errorHandler_1.ValidationError('Invalid author ID');
    }
    const deleted = AuthorService_1.AuthorService.delete(id);
    if (!deleted) {
        throw new errorHandler_1.NotFoundError('Author not found');
    }
    res.status(200).json({
        success: true,
        message: 'Author deleted successfully'
    });
};
exports.deleteAuthor = deleteAuthor;
//# sourceMappingURL=authorController.js.map