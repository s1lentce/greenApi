# 🚀 Быстрый старт GREEN-API Integration Platform

## 📦 Распаковка проекта

1. **Распакуйте ZIP файл:**
   ```bash
   unzip green-api-integration.zip
   cd green-api-integration
   ```

## 💻 Запуск локально

### Вариант 1: Быстрый старт (рекомендуется)

```bash
# 1. Установите зависимости
pnpm install

# 2. Запустите dev сервер
pnpm dev

# 3. Откройте в браузере
# http://localhost:3000
```

### Вариант 2: Если у вас npm вместо pnpm

```bash
# 1. Установите зависимости
npm install

# 2. Запустите dev сервер
npm run dev

# 3. Откройте в браузере
# http://localhost:3000
```

## ⚙️ Требования

- **Node.js** 18+ (скачайте с [nodejs.org](https://nodejs.org))
- **pnpm** 10+ (установите: `npm install -g pnpm`)
  - Или используйте **npm** 9+ (идет с Node.js)

## 🎯 Как использовать приложение

### Шаг 1: Получите параметры GREEN-API

1. Перейдите на [green-api.com](https://green-api.com)
2. Создайте бесплатный аккаунт разработчика
3. Создайте новый инстанс
4. Скопируйте:
   - **idInstance** (например: `1234567890`)
   - **ApiTokenInstance** (длинная строка с символами)

### Шаг 2: Подключите номер телефона

1. В личном кабинете GREEN-API найдите QR-код
2. Отсканируйте QR-код через WhatsApp на вашем телефоне
3. Подтвердите подключение

### Шаг 3: Тестируйте API

1. Откройте приложение (http://localhost:3000)
2. Введите **idInstance** в первое поле
3. Введите **ApiTokenInstance** во второе поле
4. Нажимайте кнопки для тестирования:
   - **getSettings** — получить параметры
   - **getStateInstance** — проверить статус (online/offline)
   - **sendMessage** — отправить сообщение
   - **sendFileByUrl** — отправить файл

5. Результаты появятся в правой панели

## 📁 Структура проекта

```
green-api-integration/
├── client/                 # Фронтенд (React)
│   ├── src/
│   │   ├── pages/         # Страницы
│   │   │   └── Home.tsx   # Главная страница
│   │   ├── components/    # Компоненты
│   │   ├── index.css      # Стили
│   │   └── App.tsx        # Главный компонент
│   └── public/            # Статические файлы
├── server/                # Бэкенд (Node.js)
├── package.json           # Зависимости
├── README.md              # Полная документация
├── DEPLOYMENT.md          # Инструкции развертывания
└── TECHNICAL_REPORT.md    # Технический отчет
```

## 🔧 Полезные команды

```bash
# Запуск в режиме разработки
pnpm dev

# Сборка для продакшена
pnpm build

# Запуск собранного проекта
pnpm start

# Проверка типов TypeScript
pnpm check

# Форматирование кода
pnpm format

# Предпросмотр собранного проекта
pnpm preview
```

## 🌐 Развертывание в Интернете

### Вариант 1: Vercel (рекомендуется, бесплатно)

```bash
# 1. Установите Vercel CLI
npm install -g vercel

# 2. Разверните
vercel

# 3. Следуйте инструкциям
# Приложение будет доступно по адресу вида:
# https://green-api-integration.vercel.app
```

### Вариант 2: Netlify (бесплатно)

```bash
# 1. Установите Netlify CLI
npm install -g netlify-cli

# 2. Авторизуйтесь
netlify login

# 3. Разверните
netlify deploy --prod --dir=dist/public
```

### Вариант 3: GitHub Pages (бесплатно)

1. Загрузьте проект на GitHub
2. Перейдите в Settings → Pages
3. Выберите "GitHub Actions" как источник
4. Приложение будет доступно по адресу:
   `https://yourusername.github.io/green-api-integration`

## 🐛 Решение проблем

### Ошибка: "pnpm: command not found"

```bash
# Установите pnpm
npm install -g pnpm

# Или используйте npm вместо pnpm
npm install
npm run dev
```

### Ошибка: "Port 3000 is already in use"

```bash
# Используйте другой порт
pnpm dev -- --port 3001
```

### Приложение не загружается

1. Проверьте консоль браузера (F12)
2. Проверьте консоль терминала
3. Убедитесь, что Node.js установлен: `node --version`
4. Переустановите зависимости:
   ```bash
   rm -rf node_modules pnpm-lock.yaml
   pnpm install
   ```

## 📚 Документация

- **README.md** — полное описание проекта и API
- **DEPLOYMENT.md** — инструкции по развертыванию
- **TECHNICAL_REPORT.md** — технический анализ
- **CONTRIBUTING.md** — рекомендации для разработчиков

## 📞 Поддержка GREEN-API

- 📖 [Документация](https://green-api.com/docs/)
- 💬 [Чат поддержки](https://green-api.com/support/)
- 📧 [Email](mailto:support@green-api.com)

## ✅ Проверка работоспособности

После запуска приложения проверьте:

- [ ] Приложение загружается на http://localhost:3000
- [ ] Интерфейс выглядит правильно
- [ ] Поля ввода работают
- [ ] Кнопки методов API видны
- [ ] Нет ошибок в консоли браузера (F12)

## 🎉 Готово!

Ваше приложение готово к использованию. Наслаждайтесь тестированием GREEN-API!

---

**Вопросы?** Смотрите полную документацию в README.md или DEPLOYMENT.md
