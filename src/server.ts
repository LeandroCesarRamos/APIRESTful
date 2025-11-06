
import app from './app';

console.log('Iniciando o servidor...');
const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
console.log('Comando app.listen executado.');
