import Express from "express";
import cors from "cors";
import banco from "./Banco.js";

// Importação apenas dos Controllers necessários
import CategoriaController from "./controllers/CategoriaController.js";
import AluguelController from "./controllers/AluguelController.js";

try {
    await banco.authenticate();
    console.log('Conexão estabelecida com sucesso.');
} catch (error) {
    console.error('Não foi possível conectar ao banco de dados:', error);
}

const api = Express();
const port = process.env.PORT || 3001;

api.use(cors());
api.use(Express.json());

api.get('/teste', (req, res) => {
    res.send('API de Aluguel de Móveis Rodando');
});

// --- ROTAS DE CATEGORIA ---
api.get('/categoria', CategoriaController.index);
api.get('/categoria/:id', CategoriaController.selecionarPorId);
api.post('/categoria', CategoriaController.store);
api.put('/categoria/:id', CategoriaController.alterar);
api.delete('/categoria/:id', CategoriaController.excluir);

// --- ROTAS DE ALUGUEL ---
api.get('/aluguel', AluguelController.index);
api.get('/aluguel/:id', AluguelController.selecionarPorId);
api.post('/alugar', AluguelController.store);
api.put('/aluguel/:id', AluguelController.alterar);
api.delete('/aluguel/:id', AluguelController.excluir);

api.listen(port, () => {
    console.log(`Api rodando... na porta ${port}.`);
}); // faz a api rodar na porta 3000.