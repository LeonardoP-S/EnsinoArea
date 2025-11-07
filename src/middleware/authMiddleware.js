const jwt = require('jsonwebtoken');
require('dotenv').config();

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    console.log('⚠️ Token não fornecido');
    return res.status(401).json({ message: 'Token não fornecido' });
  }

  const token = authHeader.split(' ')[1];
  console.log('🔹 Token recebido:', token);

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      console.error('❌ Token inválido ou expirado:', err.message);
      return res.status(401).json({ message: 'Token inválido ou expirado' });
    }

    console.log('✅ Token decodificado com sucesso:', decoded);
    req.user = decoded;
    next();
  });
};
