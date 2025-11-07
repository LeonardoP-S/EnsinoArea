const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User'); // ✅ sem chaves
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/UserController');

// Registro
router.post('/register', registerUser);

// Login
router.post('/login', async (req, res) => {
  console.log("🔹 Requisição de login recebida:", req.body);
  await loginUser(req, res);
});

// Verificação do token
router.get('/verify', async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'Token não fornecido' });

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(decoded.id);

    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });

    res.json({
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Erro na verificação do token:', error);
    res.status(401).json({ message: 'Token inválido ou expirado' });
  }
});

module.exports = router;
