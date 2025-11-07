const express = require("express");
const path = require("path");
const cors = require("cors");
require("dotenv").config();

// 💡 Conexão com banco de dados
const { sequelize } = require("./src/config/database");

// 💡 Registra o modelo User (para o Sequelize criar a tabela)
require("./src/models/User");

const app = express();
const PORT = process.env.PORT || 5037;

// === CONFIGURAÇÃO DE CORS ===
app.use(cors({
  origin: ['http://127.0.0.1:5500', 'http://localhost:5500'], // libera Live Server
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// === MIDDLEWARES ===
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// === SERVIR ARQUIVOS DO FRONT-END ===
app.use(express.static(path.join(__dirname, "/public")));
app.use(express.static(path.join(__dirname, "/paginas")));
app.use(express.static(path.join(__dirname, "/inicialpg")));

// === ROTAS DO BACKEND ===
const authRoutes = require("./src/routes/authRoutes");
const meRoutes = require("./src/routes/me");
const userRoutes = require("./src/routes/userRoutes");

app.use("/api/auth", authRoutes);
app.use("/api", meRoutes);
app.use("/api/users", userRoutes);

// === ROTA PADRÃO ===
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "inicialpg", "login.html"));
});

// 💡 Conectar ao banco e iniciar servidor
sequelize.sync({ alter: true }).then(() => {
  console.log("📦 Banco de dados sincronizado com sucesso!");
  app.listen(PORT, () => {
    console.log(`✅ Servidor rodando em: http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.error("❌ Erro ao conectar ao banco:", err);
});
