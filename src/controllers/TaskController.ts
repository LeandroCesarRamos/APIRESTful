import { Request, Response } from 'express';
import TaskService from '../services/TaskService';
import { CreateTaskRequest, UpdateTaskRequest, ApiResponse } from '../types/Task';

class TaskController {
  // GET /tasks - Listar todas as tarefas
  getAllTasks(req: Request, res: Response): void {
    try {
      const tasks = TaskService.getAllTasks();
      const response: ApiResponse<typeof tasks> = {
        success: true,
        data: tasks,
        message: `${tasks.length} tarefas encontradas`
      };
      res.json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Erro interno do servidor'
      };
      res.status(500).json(response);
    }
  }

  // GET /tasks/:id - Buscar tarefa por ID
  getTaskById(req: Request, res: Response): void {
    try {
      const { id } = req.params;
      const task = TaskService.getTaskById(id);

      if (!task) {
        const response: ApiResponse<null> = {
          success: false,
          error: 'Tarefa não encontrada'
        };
        res.status(404).json(response);
        return;
      }

      const response: ApiResponse<typeof task> = {
        success: true,
        data: task
      };
      res.json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Erro interno do servidor'
      };
      res.status(500).json(response);
    }
  }

  // POST /tasks - Criar nova tarefa
  createTask(req: Request, res: Response): void {
    try {
      const { title, description }: CreateTaskRequest = req.body;

      // Validação básica
      if (!title || !description) {
        const response: ApiResponse<null> = {
          success: false,
          error: 'Título e descrição são obrigatórios'
        };
        res.status(400).json(response);
        return;
      }

      const newTask = TaskService.createTask({ title, description });
      const response: ApiResponse<typeof newTask> = {
        success: true,
        data: newTask,
        message: 'Tarefa criada com sucesso'
      };
      res.status(201).json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Erro interno do servidor'
      };
      res.status(500).json(response);
    }
  }

  // PUT /tasks/:id - Atualizar tarefa
  updateTask(req: Request, res: Response): void {
    try {
      const { id } = req.params;
      const updateData: UpdateTaskRequest = req.body;

      const updatedTask = TaskService.updateTask(id, updateData);

      if (!updatedTask) {
        const response: ApiResponse<null> = {
          success: false,
          error: 'Tarefa não encontrada'
        };
        res.status(404).json(response);
        return;
      }

      const response: ApiResponse<typeof updatedTask> = {
        success: true,
        data: updatedTask,
        message: 'Tarefa atualizada com sucesso'
      };
      res.json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Erro interno do servidor'
      };
      res.status(500).json(response);
    }
  }

  // DELETE /tasks/:id - Deletar tarefa
  deleteTask(req: Request, res: Response): void {
    try {
      const { id } = req.params;
      const deleted = TaskService.deleteTask(id);

      if (!deleted) {
        const response: ApiResponse<null> = {
          success: false,
          error: 'Tarefa não encontrada'
        };
        res.status(404).json(response);
        return;
      }

      const response: ApiResponse<null> = {
        success: true,
        message: 'Tarefa deletada com sucesso'
      };
      res.json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Erro interno do servidor'
      };
      res.status(500).json(response);
    }
  }
}

export default new TaskController();