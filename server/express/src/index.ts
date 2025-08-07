import express from 'express';
import cors from 'cors';
import { initializeDatabase } from '@agidesk/shared/db';
import { createTasksRouter } from './routes/tasks';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'task-manager-api'
  });
});

// Initialize database and start server
const startServer = async () => {
  try {
    // Initialize the database
    const db = await initializeDatabase();
    console.log('Database initialized successfully');

    // Setup routes
    app.use('/api/tasks', createTasksRouter(db));

    // 404 handler
    app.use('*', (req, res) => {
      res.status(404).json({
        success: false,
        error: 'Endpoint not found'
      });
    });

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/health`);
      console.log(`📝 Tasks API: http://localhost:${PORT}/api/tasks`);
    });

  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  process.exit(0);
});

startServer();
