# Telegram Transport

Лёгкий HTTP → Telegram форвардер, повторяющий Telegram Bot API маршрут отправки сообщения.

## Как работает
- Эндпоинт: `POST /bot<TOKEN>/sendMessage`
- Тело: стандартное JSON-форматирование Telegram (`chat_id`, `text`, `parse_mode`, и др.). Токен берётся из пути.
- Сервис валидирует вход, проксирует в Telegram API и возвращает ответ.

## Запуск (Docker Compose)
```bash
docker compose up --build
```
Слушает `http://localhost:3000`.

## Ручной запуск
```bash
npm install
npm run dev        # dev-режим
npm run build
npm start          # prod-сборка из dist
```

## Пример запроса
```bash
curl -X POST http://localhost:3000/bot<YOUR_TOKEN>/sendMessage \
  -H "Content-Type: application/json" \
  -d '{"chat_id":123,"text":"hello","parse_mode":"MarkdownV2"}'
```

## Переменные окружения
- `PORT` (default: 3000)
- `REQUEST_TIMEOUT_MS` (default: 5000)

## Тесты
```bash
npm test
```

## Стек
- Node.js 20, TypeScript
- Fastify + Ajv
- undici, pino
- Jest, supertest
