require('dotenv').config();
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,     // Nome do banco
  process.env.DB_USER,     // Usuário do PostgreSQL
  process.env.DB_PASS,     // Senha
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: false,
  }
);

// 💡 Teste automático de conexão (opcional)
sequelize.authenticate()
  .then(() => console.log('✅ Conectado ao PostgreSQL com sucesso!'))
  .catch((err) => console.error('❌ Erro ao conectar ao banco:', err));

module.exports = { sequelize }; // <<-- EXPORTAÇÃO CORRETA
