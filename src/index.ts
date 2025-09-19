import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { logger } from './middleware/validation';
import { errorHandler, notFound } from './middleware/errorHandler';
import authorRoutes from './routes/authorRoutes';
import bookRoutes from './routes/bookRoutes';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON bodies
app.use(logger); // Custom logger middleware

// Routes
app.use('/authors', authorRoutes);
app.use('/books', bookRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Library API is running',
    timestamp: new Date().toISOString()
  });
});

// 404 handler for undefined routes
app.use(notFound);

// Error handling middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Library API server is running on port ${PORT}`);
  console.log(`📚 Health check: http://localhost:${PORT}/health`);
  console.log(`👥 Authors endpoint: http://localhost:${PORT}/authors`);
  console.log(`📖 Books endpoint: http://localhost:${PORT}/books`);
});

export default app;

