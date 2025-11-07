const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User'); // ⚠️ Verifique se é { User } ou User diretamente
require('dotenv').config();

// Registrar novo usuário
exports.registerUser = async (req, res) => {
  try {
    const { firstName, email, password, role } = req.body;
    console.log('🔹 Registro recebido:', req.body);

    // Verifica se o e-mail já existe
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      console.log('⚠️ E-mail já cadastrado:', email);
      return res.status(400).json({ message: 'E-mail já cadastrado.' });
    }

    // Cria hash da senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // Cria usuário
    const user = await User.create({
      firstName,
      email,
      password: hashedPassword,
      role: role || 'aluno'
    });

    console.log('✅ Usuário criado com sucesso:', user.id);
    res.status(201).json({ message: 'Usuário cadastrado com sucesso!', user });
  } catch (error) {
    console.error('❌ Erro ao registrar usuário:', error);
    res.status(500).json({ message: 'Erro ao registrar usuário', error });
  }
};

// Login de usuário
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('🔹 Login recebido:', email);

    const user = await User.findOne({ where: { email } });
    if (!user) {
      console.log('⚠️ Usuário não encontrado:', email);
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }

    const senhaValida = await bcrypt.compare(password, user.password);
    if (!senhaValida) {
      console.log('⚠️ Senha incorreta para:', email);
      return res.status(401).json({ message: 'Senha incorreta.' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    console.log('✅ Login bem-sucedido:', email, 'Token gerado');
    res.json({
      message: 'Login bem-sucedido!',
      token,
      user: {
        id: user.id,
        firstName: user.firstName,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('❌ Erro ao fazer login:', error);
    res.status(500).json({ message: 'Erro ao fazer login', error });
  }
};
