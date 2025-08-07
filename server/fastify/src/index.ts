import fastify from 'fastify';
import cors from '@fastify/cors';
import { initializeDatabase } from '@agidesk/shared/db';
import { registerTaskRoutes } from './routes/tasks.js';

const server = fastify({
  logger: true
});

const PORT = 3001;

// Initialize database and start server
const start = async (): Promise<void> => {
  try {
    // Register CORS plugin
    await server.register(cors, {
      origin: true,
      credentials: true
    });

    // Initialize the database
    const db = await initializeDatabase();
    server.log.info('Database initialized successfully');

    // Register task routes
    await registerTaskRoutes(server, db);

    // Health check endpoint
    server.get('/health', async (request, reply) => {
      return reply.send({
        status: 'ok',
        timestamp: new Date().toISOString(),
        service: 'task-manager-fastify-api'
      });
    });

    // 404 handler
    server.setNotFoundHandler(async (request, reply) => {
      return reply.status(404).send({
        success: false,
        error: 'Endpoint not found'
      });
    });

    // Start server
    await server.listen({ port: PORT, host: '0.0.0.0' });
    server.log.info(`🚀 Fastify server running on http://localhost:${PORT}`);
    server.log.info(`📊 Health check: http://localhost:${PORT}/health`);
    server.log.info(`📝 Tasks API: http://localhost:${PORT}/api/tasks`);

  } catch (error) {
    server.log.error(error, 'Failed to start server');
    process.exit(1);
  }
};

// Handle graceful shutdown
const gracefulShutdown = async (signal: string) => {
  server.log.info(`${signal} received, shutting down gracefully`);
  try {
    await server.close();
    process.exit(0);
      } catch (error) {
      server.log.error(error, 'Error during shutdown');
      process.exit(1);
    }
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

start();
