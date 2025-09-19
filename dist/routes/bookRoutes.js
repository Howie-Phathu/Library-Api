"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bookController_1 = require("../controllers/bookController");
const bookValidation_1 = require("../middleware/bookValidation");
const router = (0, express_1.Router)();
// Book routes
router.post('/', bookValidation_1.validateBookData, bookController_1.createBook);
router.get('/', bookController_1.searchBooks); // This handles both listing and searching
router.get('/:id', bookController_1.getBookById);
router.put('/:id', bookValidation_1.validateBookUpdateData, bookController_1.updateBook);
router.delete('/:id', bookController_1.deleteBook);
exports.default = router;
//# sourceMappingURL=bookRoutes.js.map