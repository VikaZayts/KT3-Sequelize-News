const sequelize = require('./connection');
const Category = require('./Category');
const Article = require('./Article');

// Связь 1:N: одна категория - много статей
Category.hasMany(Article, { foreignKey: 'categoryId' });
Article.belongsTo(Category, { foreignKey: 'categoryId' });

// Синхронизация: создаёт таблицы categories и articles на основе моделей
async function syncModels() {
  await sequelize.sync({ force: true });
}

module.exports = { sequelize, Category, Article, syncModels };
