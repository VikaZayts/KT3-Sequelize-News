const { Op } = require('sequelize');
const { sequelize, Category, Article } = require('./models');

// 1. Все статьи
async function getAllArticles() {
  return Article.findAll();
}

// 2. Статья по id
async function getArticleById(id) {
  return Article.findByPk(id);
}

// 3. Все статьи категории "Спорт" (where + include)
async function getArticlesByCategoryName(categoryName) {
  return Article.findAll({
    include: [{
      model: Category,
      where: { name: categoryName },
    }],
  });
}

// 4. Создать новую статью
async function createArticle(title, content, categoryId) {
  return Article.create({ title, content, categoryId });
}

// 5. Все категории
async function getAllCategories() {
  return Category.findAll();
}

async function main() {
  const articles = await getAllArticles();
  console.log('\n=== Все статьи ===');
  console.log(articles.map((a) => `#${a.id} ${a.title}`).join('\n'));

  const firstArticle = await getArticleById(1);
  console.log('\n=== Статья по id=1 ===');
  console.log(firstArticle ? `${firstArticle.title}: ${firstArticle.content}` : 'Не найдено');

  const sportArticles = await getArticlesByCategoryName('Спорт');
  console.log('\n=== Статьи категории "Спорт" ===');
  console.log(sportArticles.map((a) => a.title).join('\n'));

  const newArticle = await createArticle(
    'Концерт звёздного исполнителя',
    'Состоялся большой концерт в столичном зале.',
    3,
  );
  console.log('\n=== Создана новая статья ===');
  console.log(`#${newArticle.id} ${newArticle.title}`);

  const categories = await getAllCategories();
  console.log('\n=== Все категории ===');
  console.log(categories.map((c) => `#${c.id} ${c.name}`).join('\n'));

  await sequelize.close();
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  getAllArticles,
  getArticleById,
  getArticlesByCategoryName,
  createArticle,
  getAllCategories,
};
