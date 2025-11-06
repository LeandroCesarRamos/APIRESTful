import express from 'express';
import path from 'path';
import TaskController from './controllers/TaskController';
import TaskService from './services/TaskService';

const app = express();
app.use(express.json());

// Servir arquivos estáticos (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, '../')));

// Middleware para CORS (permitir requisições do frontend)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Inicializar dados de exemplo
TaskService.initializeSampleTasks();

// Rota raiz
app.get('/', (req, res) => {
  res.send({ 
    message: 'API RESTful com TypeScript funcionando!',
    endpoints: {
      'GET /tasks': 'Listar todas as tarefas',
      'GET /tasks/:id': 'Buscar tarefa por ID',
      'POST /tasks': 'Criar nova tarefa',
      'PUT /tasks/:id': 'Atualizar tarefa',
      'DELETE /tasks/:id': 'Deletar tarefa'
    }
  });
});

// Rotas das tarefas
app.get('/tasks', TaskController.getAllTasks.bind(TaskController));
app.get('/tasks/:id', TaskController.getTaskById.bind(TaskController));
app.post('/tasks', TaskController.createTask.bind(TaskController));
app.put('/tasks/:id', TaskController.updateTask.bind(TaskController));
app.delete('/tasks/:id', TaskController.deleteTask.bind(TaskController));

export default app;
