import { Router, Request, Response } from 'express';
import { Low } from 'lowdb';
import { DatabaseSchema } from '@agidesk/shared/db';

export const createTasksRouter = (db: Low<DatabaseSchema>): Router => {
  const router = Router();

  // GET /api/tasks - Get all tasks
  router.get('/', async (req: Request, res: Response) => {
    try {
      await db.read();
      const tasks = db.data.tasks;
      res.json({
        success: true,
        data: tasks,
        count: tasks.length
      });
    } catch (error) {
      console.error('Error fetching tasks:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch tasks'
      });
    }
  });

  return router;
};
