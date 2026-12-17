const { sequelize, Category, Article, syncModels } = require('./models');

// Наполнение таблиц тестовыми данными (по 3-5 записей)
async function seed() {
  await syncModels();

  const [sport, tech, culture] = await Category.bulkCreate([
    { name: 'Спорт' },
    { name: 'Технологии' },
    { name: 'Культура' },
  ]);

  await Article.bulkCreate([
    { title: 'Сборная выиграла турнир', content: 'Национальная сборная одержала победу в финале.', categoryId: sport.id },
    { title: 'Новый рекорд в беге на 100 метров', content: 'Спортсмен установил новый мировой рекорд.', categoryId: sport.id },
    { title: 'Вышла новая модель смартфона', content: 'Компания представила флагманский смартфон.', categoryId: tech.id },
    { title: 'ИИ научился писать код', content: 'Нейросеть показала впечатляющие результаты в программировании.', categoryId: tech.id },
    { title: 'Открылась выставка современного искусства', content: 'В музее представлены работы молодых художников.', categoryId: culture.id },
  ]);

  console.log('База данных заполнена тестовыми данными.');
  await sequelize.close();
}

seed().catch(console.error);
