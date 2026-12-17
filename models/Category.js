const { DataTypes } = require('sequelize');
const sequelize = require('./connection');

// Модель "Категория" - name обязательное и уникальное поле
const Category = sequelize.define('Category', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
});

module.exports = Category;
