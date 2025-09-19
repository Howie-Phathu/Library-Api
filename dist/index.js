"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const validation_1 = require("./middleware/validation");
const errorHandler_1 = require("./middleware/errorHandler");
const authorRoutes_1 = __importDefault(require("./routes/authorRoutes"));
const bookRoutes_1 = __importDefault(require("./routes/bookRoutes"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
// Middleware
app.use((0, helmet_1.default)()); // Security headers
app.use((0, cors_1.default)()); // Enable CORS
app.use(express_1.default.json()); // Parse JSON bodies
app.use(validation_1.logger); // Custom logger middleware
// Routes
app.use('/authors', authorRoutes_1.default);
app.use('/books', bookRoutes_1.default);
// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Library API is running',
        timestamp: new Date().toISOString()
    });
});
// 404 handler for undefined routes
app.use(errorHandler_1.notFound);
// Error handling middleware
app.use(errorHandler_1.errorHandler);
// Start server
app.listen(PORT, () => {
    console.log(`🚀 Library API server is running on port ${PORT}`);
    console.log(`📚 Health check: http://localhost:${PORT}/health`);
    console.log(`👥 Authors endpoint: http://localhost:${PORT}/authors`);
    console.log(`📖 Books endpoint: http://localhost:${PORT}/books`);
});
exports.default = app;
//# sourceMappingURL=index.js.map