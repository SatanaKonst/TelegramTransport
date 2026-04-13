# Repository Guidelines

Отвечай  на русском.
После каждой задачи собирай саммари в папаку .memory_bank/ У файла ставь текущую дату в постфикс.

# Задача
Приложение - транспорт для теоеграм.

#  Логика работы
1. Поднимаем вебсервер
2. Принимаем запрос в формате телеграмм (смотри документацию https://core.telegram.org/)
3. Данные для подключения (токен и ид чата приходят также в запросе)
4. Пересылаем запрос в телеграмм
5. Получаем ответ и отправляем его назад

## План работы (реализация транспорта)
1) Выбрать стек: Node.js 20, Fastify для HTTP, `undici` для запросов в Telegram API.
2) Добавить базовую структуру: `src/server.ts`, `src/routes/forward.ts`, `src/services/telegram.ts`, `config/env.ts`, `tests/`.
3) Реализовать HTTP endpoint `/forward`:
   - Принимает JSON `{ token, chatId, text }` (опционально `parseMode`).
   - Валидировать через схемы Fastify (Ajv).
4) Сервис отправки: в `telegram.ts` сформировать URL `https://api.telegram.org/bot${token}/sendMessage`, использовать `undici` с тайм-аутом/повтором.
5) Логирование и обработка ошибок: `pino` + маскирование токенов в логах.
6) Тесты: Jest + `supertest` на маршрут, `nock` для моков Telegram.
7) Docker: multi-stage Dockerfile (builder → runner на node:20-alpine), `npm ci`, `npm run build`, `npm start`.
8) Документация: обновить README/AGENTS с примерами запроса и запуском контейнера.

## Команды разработки
- `npm install` — поставить зависимости.
- `npm run dev` — запуск сервера в dev-режиме.
- `npm run build` — сборка в `dist/`.
- `npm start` — запуск собранной версии.
- `npm test` — юнит/интеграционные тесты.

## Пример запроса
```
POST /bot<YOUR_TOKEN>/sendMessage
{
  "chat_id": 987654321,
  "text": "hello",
  "parse_mode": "MarkdownV2"
}
```

## Запуск в Docker
```
docker build -t telegram-transport .
docker run -p 3000:3000 -e PORT=3000 telegram-transport
```
