const { DataTypes } = require('sequelize');
const sequelize = require('./connection');

// Модель "Статья" - title обязательное поле, content - текст, categoryId - внешний ключ
const Article = sequelize.define('Article', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  content: {
    type: DataTypes.TEXT,
  },
});

module.exports = Article;
