const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database'); // <- IMPORTA COM CHAVES!

const User = sequelize.define('User', {
  firstName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'aluno',
  },
}, {
  tableName: 'Users',
  timestamps: true,
});

module.exports = User;
