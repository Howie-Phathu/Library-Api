"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBooksByAuthor = void 0;
const BookService_1 = require("../services/BookService");
const errorHandler_1 = require("../middleware/errorHandler");
// Get books by author ID
const getBooksByAuthor = (req, res) => {
    const authorId = parseInt(req.params.id);
    if (isNaN(authorId)) {
        throw new errorHandler_1.ValidationError('Invalid author ID');
    }
    const books = BookService_1.BookService.getByAuthorId(authorId);
    res.status(200).json({
        success: true,
        data: books,
        count: books.length,
        message: 'Books retrieved successfully'
    });
};
exports.getBooksByAuthor = getBooksByAuthor;
//# sourceMappingURL=authorBookController.js.map