import { Task, CreateTaskRequest, UpdateTaskRequest } from '../types/Task';
import { v4 as uuidv4 } from 'uuid';

class TaskService {
  private tasks: Task[] = [];

  // List all tasks
  getAllTasks(): Task[] {
    return this.tasks;
  }

  // Search task by ID
  getTaskById(id: string): Task | undefined {
    return this.tasks.find(task => task.id === id);
  }

  // Create new task
  createTask(data: CreateTaskRequest): Task {
    const newTask: Task = {
      id: uuidv4(),
      title: data.title,
      description: data.description,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.tasks.push(newTask);
    return newTask;
  }

  // Update task
  updateTask(id: string, data: UpdateTaskRequest): Task | undefined {
    const taskIndex = this.tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) {
      return undefined;
    }

    const updatedTask: Task = {
      ...this.tasks[taskIndex],
      ...data,
      updatedAt: new Date()
    };

    this.tasks[taskIndex] = updatedTask;
    return updatedTask;
  }

  // Delete task
  deleteTask(id: string): boolean {
    const taskIndex = this.tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) {
      return false;
    }

    this.tasks.splice(taskIndex, 1);
    return true;
  }

  // Add some example tasks
  initializeSampleTasks(): void {
    if (this.tasks.length === 0) {
      this.tasks = [
        {
          id: uuidv4(),
          title: 'Study TypeScript',
          description: 'Learning about types, interfaces, and generics',
          completed: false,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          title: 'Create RESTful API',
          description: 'Developing CRUD endpoints with Express',
          completed: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          title: 'Implement Frontend',
          description: 'Create a web interface to consume the API',
          completed: false,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];
    }
  }
}

export default new TaskService();