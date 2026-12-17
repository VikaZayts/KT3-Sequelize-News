const { execSync } = require('child_process');

// Последовательно заполняет базу тестовыми данными и выполняет запросы
execSync('node seed.js', { stdio: 'inherit' });
execSync('node queries.js', { stdio: 'inherit' });
