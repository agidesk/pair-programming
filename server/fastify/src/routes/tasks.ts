import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { Low } from 'lowdb';
import { DatabaseSchema } from '@agidesk/shared/db';

interface TaskQuery {
  limit?: number;
  offset?: number;
}

export const registerTaskRoutes = async (
  fastify: FastifyInstance,
  db: Low<DatabaseSchema>
): Promise<void> => {
  // GET /api/tasks - Get all tasks
  fastify.get('/api/tasks', async (request: FastifyRequest<{ Querystring: TaskQuery }>, reply: FastifyReply) => {
    try {
      await db.read();
      const tasks = db.data.tasks;
      
      return reply.send({
        success: true,
        data: tasks,
        count: tasks.length
      });
    } catch (error) {
      fastify.log.error(error, 'Error fetching tasks');
      return reply.status(500).send({
        success: false,
        error: 'Failed to fetch tasks'
      });
    }
  });
};
