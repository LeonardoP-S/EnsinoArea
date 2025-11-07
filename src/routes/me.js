const express = require('express');
const router = express.Router();
const User = require('../models/User'); // ✅ sem chaves
const authMiddleware = require('../middleware/authMiddleware');

// Retorna o usuário autenticado
router.get('/me', authMiddleware, async (req, res) => {
  console.log('🔹 Requisição /me recebida. req.user:', req.user);
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ['id', 'firstName', 'email', 'role', 'createdAt']
    });

    if (!user) {
      console.log('⚠️ Usuário não encontrado no banco. ID:', req.user.id);
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    console.log('✅ Usuário encontrado no banco:', user.id);
    res.json(user);
  } catch (error) {
    console.error('❌ Erro ao buscar usuário:', error);
    res.status(500).json({ message: 'Erro ao buscar usuário', error });
  }
});

module.exports = router;
