# Node.js HTTP Server (без Express)

##  Запуск

```bash
node server.js

GET
/ → Home
/about → About
/contact → Contact
POST
/submit

Обмеження
Максимальний розмір body: 1MB
Формат: application/x-www-form-urlencoded
Є базова XSS санітизація

 Помилки
404 — маршрут не знайдено
400 — неправильні дані
413 — занадто великий запит
500 — серверна помилка