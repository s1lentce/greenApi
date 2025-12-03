## 🚀 Быстрый старт

### Предварительные требования

- Node.js 18+ (рекомендуется 20+)
- pnpm 10+ или npm 9+

### Установка зависимостей

```bash
pnpm install
```

### Запуск в режиме разработки

```bash
pnpm dev
```

Приложение будет доступно по адресу `http://localhost:3000`

### Сборка для продакшена

```bash
pnpm build
```

Собранные файлы будут находиться в папке `dist/`

### Запуск продакшена локально

```bash
pnpm start
```

## 📖 Как использовать приложение

### Шаг 1: Создание инстанса GREEN-API

1. Перейдите на сайт [green-api.com](https://green-api.com)
2. Создайте аккаунт разработчика (бесплатно)
3. Создайте новый инстанс в личном кабинете
4. Скопируйте значения **idInstance** и **ApiTokenInstance**

### Шаг 2: Подключение номера телефона

1. В личном кабинете GREEN-API найдите QR-код для вашего инстанса
2. Отсканируйте QR-код с помощью WhatsApp на вашем телефоне
3. Подтвердите подключение номера телефона

### Шаг 3: Тестирование методов API

1. Откройте приложение в браузере
2. Введите **idInstance** в первое поле
3. Введите **ApiTokenInstance** во второе поле
4. Нажимайте кнопки методов для тестирования:
   - **getSettings** — получить параметры инстанса
   - **getStateInstance** — проверить состояние (online/offline)
   - **sendMessage** — отправить сообщение (введите номер телефона)
   - **sendFileByUrl** — отправить файл (введите URL файла и номер телефона)

5. Результаты будут отображены в правой панели

## 🏗️ Структура проекта

```
green-api-integration/
├── client/
│   ├── public/                 # Статические файлы
│   ├── src/
│   │   ├── components/         # Переиспользуемые компоненты
│   │   │   └── ui/            # shadcn/ui компоненты
│   │   ├── pages/             # Страницы приложения
│   │   │   └── Home.tsx       # Главная страница с интеграцией
│   │   ├── contexts/          # React контексты
│   │   ├── lib/               # Утилиты и вспомогательные функции
│   │   ├── App.tsx            # Главный компонент приложения
│   │   ├── main.tsx           # Точка входа React
│   │   └── index.css          # Глобальные стили и дизайн-токены
│   └── index.html             # HTML шаблон
├── server/
│   └── index.ts               # Express сервер для продакшена
├── package.json               # Зависимости проекта
├── vite.config.ts             # Конфигурация Vite
├── tailwind.config.ts         # Конфигурация Tailwind CSS
└── README.md                  # Этот файл
```

## 🔧 Технологический стек

| Технология | Версия | Назначение |
|-----------|--------|-----------|
| React | 19.0.0 | UI фреймворк |
| Vite | 7.1.7 | Сборщик и dev-сервер |
| Tailwind CSS | 4.1.14 | Утилиты для стилизации |
| shadcn/ui | latest | UI компоненты |
| TypeScript | 5.6.3 | Типизация JavaScript |
| Wouter | 3.3.5 | Маршрутизация |
| Lucide React | 0.453.0 | Иконки |
| Framer Motion | 12.23.22 | Анимации |

## 📝 API Методы

### getSettings

Получает параметры и настройки инстанса.

**Запрос:**
```
POST /waInstance{idInstance}/getSettings/{apiTokenInstance}
```

**Ответ:**
```json
{
  "wid": "79991234567@c.us",
  "countryInstance": "RU",
  "typeAccount": "personal",
  "webhookUrl": "https://example.com/webhook",
  "webhookUrlToken": "token",
  "delaySendMessagesMilliseconds": 0,
  "markIncomingMessagesAsRead": true,
  "markIncomingMessagesAsReadOnReply": false,
  "outgoingWebhook": "yes",
  "outgoingMessageWebhook": "yes",
  "outgoingAPIMessageWebhook": "yes",
  "incomingWebhook": "yes",
  "deviceWebhook": "yes",
  "stateWebhook": "yes"
}
```

### getStateInstance

Получает текущее состояние инстанса (online/offline).

**Запрос:**
```
POST /waInstance{idInstance}/getStateInstance/{apiTokenInstance}
```

**Ответ:**
```json
{
  "stateInstance": "authorized"
}
```

### sendMessage

Отправляет текстовое сообщение в WhatsApp.

**Запрос:**
```json
{
  "chatId": "79991234567@c.us",
  "message": "Текст сообщения"
}
```

**Ответ:**
```json
{
  "idMessage": "BAE5E8E4F2C2E4A3F2E4A3F2E4A3F2E4"
}
```

### sendFileByUrl

Отправляет файл по URL в WhatsApp.

**Запрос:**
```json
{
  "chatId": "79991234567@c.us",
  "urlFile": "https://example.com/document.pdf",
  "fileName": "document.pdf"
}
```

**Ответ:**
```json
{
  "idMessage": "BAE5E8E4F2C2E4A3F2E4A3F2E4A3F2E4"
}
```

## 🔐 Безопасность

- **Параметры подключения** хранятся только в памяти браузера (не сохраняются на сервер)
- **ApiTokenInstance** отображается как пароль для предотвращения случайного раскрытия
- **HTTPS** используется для всех запросов к GREEN-API
- **CORS** настроен правильно для безопасного взаимодействия с API
