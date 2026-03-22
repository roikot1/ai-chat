# AI Чат — Душевный помощник

Тёплый и уютный лендинг с AI-чатом на русском языке.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-purple)

## ✨ Возможности

- 🎥 YouTube видео с кнопкой звука
- 💬 AI-чат с душевными ответами
- 📱 Адаптивный дизайн для мобильных
- 🎨 Нежный лиловый дизайн
- ⚡ Быстрая работа на Next.js 16

## 🚀 Быстрый старт

### Локальный запуск

```bash
# Установите зависимости
bun install

# Запустите сервер
bun run dev

# Откройте http://localhost:3000
```

### Деплой на Vercel (рекомендуется)

1. Загрузите проект на GitHub
2. Зайдите на [vercel.com](https://vercel.com)
3. Нажмите **"Import Project"**
4. Выберите репозиторий
5. Нажмите **"Deploy"**
6. Готово! 🎉

## 📁 Структура проекта

```
src/
├── app/
│   ├── page.tsx          # Главная страница
│   ├── layout.tsx        # Базовый layout
│   ├── globals.css       # Глобальные стили
│   └── api/chat/
│       └── route.ts      # API для чата
├── components/ui/
│   ├── button.tsx        # Компонент кнопки
│   └── textarea.tsx      # Компонент текстового поля
└── lib/
    └── utils.ts          # Утилиты
```

## ⚙️ Настройка

### Замена YouTube видео

В файле `src/app/page.tsx` измените ID видео:

```typescript
const YOUTUBE_VIDEO_ID = "ВАШ_ID_ВИДЕО"
```

ID видео — это часть ссылки после `youtube.com/watch?v=` или `youtube.com/shorts/`

### API ключ (опционально)

Если хотите использовать Perplexity API, в файле `src/app/api/chat/route.ts`:

```typescript
const PERPLEXITY_API_KEY = "pplx-ваш-ключ"
```

По умолчанию чат работает без дополнительных ключей.

## 🛠️ Технологии

- **Next.js 16** — React фреймворк
- **TypeScript** — типизация
- **Tailwind CSS 4** — стили
- **z-ai-web-dev-sdk** — AI интеграция

## 📦 Другие платформы

### Netlify

```bash
bun run build
# Загрузите папку .next на Netlify
```

### Docker

```bash
docker build -t ai-chat .
docker run -p 3000:3000 ai-chat
```

### Свой сервер (VPS)

```bash
# На сервере
bun install
bun run build
bun run start
```

## 📝 Лицензия

MIT

---

Сделано с заботой ✨
