import { Task, CreateTaskRequest, ApiResponse } from '@agidesk/shared/types';

const API_BASE_URL = '/api';

export const tasksApi = {
  // Get all tasks
  async getAllTasks(): Promise<ApiResponse<Task[]>> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks`);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch tasks');
      }
      
      return data;
    } catch (error) {
      console.error('Error fetching tasks:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  },

  // Get a specific task
  async getTask(id: string): Promise<ApiResponse<Task>> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${id}`);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch task');
      }
      
      return data;
    } catch (error) {
      console.error('Error fetching task:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  },

  // Create a new task (for future implementation)
  async createTask(taskData: CreateTaskRequest): Promise<ApiResponse<Task>> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to create task');
      }
      
      return data;
    } catch (error) {
      console.error('Error creating task:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }
};
