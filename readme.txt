фінальній скріншот із меню модюля, де видно пройдені вправи зробити неможливо, так як видає помилку EPERM, Permission denied.

тому всі завдання виконано, але просто без скріншоту.


Ось детальний файл README.md у текстовому форматі, де розписано, як запускати та перевіряти кожне завдання окремо.

10.1 ENV CONFIG (env_config.js)
Сервер, який використовує змінні середовища для налаштування порту, з fallback-значенням за замовчуванням.

1. Запуск сервера (зі змінною середовища):

Bash
PORT=8080 node env_config.js
(Для запуску зі стандартним портом 3000 просто виконайте node env_config.js)

2. Тестування (cURL):

Bash
curl -i http://127.0.0.1:8080/
3. Валідація завдання:

Bash
eu-node-basics verify 31 env_config.js
10.2 GITHUB ACTIONS (.github/workflows/autograde.yml)
Налаштування базового CI workflow для GitHub Actions, який автоматично запускає тести при push та pull_request.

1. Створення файлу:
Переконайтеся, що файл autograde.yml знаходиться у правильній директорії:

Bash
mkdir -p .github/workflows
# Створіть файл .github/workflows/autograde.yml з конфігурацією
2. Валідація завдання:

Bash
eu-node-basics verify 33 .github/workflows/autograde.yml
10.3 PRODUCTION HARDENING (production_hardening.js)
Production-ready сервер із налаштованим CORS, HTTP-заголовками безпеки та стійкістю до внутрішніх помилок.

1. Запуск сервера:

Bash
node production_hardening.js 3000
2. Тестування (cURL):

Bash
# Перевірка health-чек маршруту (очікується 200 OK та JSON)
curl -i http://127.0.0.1:3000/health

# Перевірка CORS OPTIONS (очікується 204 No Content)
curl -i -X OPTIONS http://127.0.0.1:3000/health

# Перевірка обробки помилок (очікується 500 Internal Server Error, сервер не повинен впасти)
curl -i http://127.0.0.1:3000/boom
3. Валідація завдання:

Bash
eu-node-basics verify 35 production_hardening.js