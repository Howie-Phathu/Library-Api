"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authorController_1 = require("../controllers/authorController");
const authorBookController_1 = require("../controllers/authorBookController");
const validation_1 = require("../middleware/validation");
const router = (0, express_1.Router)();
// Author routes
router.post('/', validation_1.validateAuthorData, authorController_1.createAuthor);
router.get('/', authorController_1.getAllAuthors);
router.get('/:id', authorController_1.getAuthorById);
router.get('/:id/books', authorBookController_1.getBooksByAuthor);
router.put('/:id', validation_1.validateAuthorData, authorController_1.updateAuthor);
router.delete('/:id', authorController_1.deleteAuthor);
exports.default = router;
//# sourceMappingURL=authorRoutes.js.map