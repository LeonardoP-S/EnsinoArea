require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { sequelize } = require('./src/models');

const app = express();
const PORT = process.env.PORT || 5037;

// ✅ Habilita o CORS para o Live Server
app.use(cors({
  origin: ['http://127.0.0.1:5500', 'http://localhost:5500'], // permite as duas origens
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// ✅ Middlewares para ler JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Se você usa body-parser em partes antigas:
app.use(bodyParser.json());

// ✅ Teste simples para verificar o servidor
app.get('/', (req, res) => {
  res.send('Servidor está rodando e aceitando conexões do Live Server!');
});

// ✅ Rotas principais
const authRoutes = require('./src/routes/authRoutes');
app.use('/api/auth', authRoutes);

// ✅ Conexão com o banco e inicialização do servidor
sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
  });
}).catch((err) => {
  console.error('❌ Erro ao conectar ao banco:', err);
});
