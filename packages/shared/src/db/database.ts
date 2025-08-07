import { JSONFilePreset } from 'lowdb/node';
import { Low } from 'lowdb';
import { randomUUID } from 'node:crypto';
import { Task } from '../types/task.js';

export interface DatabaseSchema {
  tasks: Task[];
}

const defaultData: DatabaseSchema = {
  tasks: []
};

// Initialize the database
export const initializeDatabase = async (): Promise<Low<DatabaseSchema>> => {
  const db = await JSONFilePreset<DatabaseSchema>('db.json', defaultData);
  
  // Add some sample data if the database is empty
  if (db.data.tasks.length === 0) {
    const sampleTasks: Task[] = [
      {
        id: randomUUID(),
        title: 'Sample Task 1',
        description: 'This is a sample task to demonstrate the API',
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: randomUUID(),
        title: 'Sample Task 2',
        description: 'Another sample task',
        completed: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    
    db.data.tasks = sampleTasks;
    await db.write();
  }
  
  return db;
};
