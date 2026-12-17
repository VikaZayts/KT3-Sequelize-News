# sequelize-news

Контрольная точка №3 — «Модели Sequelize». Вариант 1 (Новости).

## Модели и связь

| Модель     | Поля                                              |
|------------|----------------------------------------------------|
| Category   | name (string, notNull, unique)                      |
| Article    | title (string, notNull), content (text), categoryId (FK) |

Связь: `Category.hasMany(Article)` / `Article.belongsTo(Category)` — одна категория содержит много статей (1:N).

## Структура проекта

```
sequelize-news/
├── models/
│   ├── connection.js   # подключение Sequelize к SQLite
│   ├── index.js        # ассоциации + sync()
│   ├── Category.js
│   └── Article.js
├── seed.js              # заполнение тестовыми данными (bulkCreate)
├── queries.js            # 5 запросов: findAll, findByPk, where+include, create
├── index.js              # запускает seed, затем queries
└── package.json
```

## Запросы (queries.js)

1. `getAllArticles()` — все статьи (`findAll`).
2. `getArticleById(id)` — статья по id (`findByPk`).
3. `getArticlesByCategoryName(name)` — статьи категории «Спорт» (`where` внутри `include`).
4. `createArticle(title, content, categoryId)` — создать новую статью (`create`).
5. `getAllCategories()` — все категории (`findAll`).

## Установка и запуск

```bash
npm install
npm start
```

Команда `npm start` заполнит базу тестовыми данными и выполнит все запросы с выводом в консоль.

Файл базы данных `database.sqlite` создаётся автоматически и исключён из репозитория через `.gitignore`.
