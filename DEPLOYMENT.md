# Руководство по развертыванию GREEN-API Integration Platform

Этот документ содержит подробные инструкции по развертыванию приложения на различных платформах.

## 📋 Содержание

1. [Локальное развертывание](#локальное-развертывание)
2. [Развертывание на Vercel](#развертывание-на-vercel)
3. [Развертывание на Netlify](#развертывание-на-netlify)
4. [Развертывание на GitHub Pages](#развертывание-на-github-pages)
5. [Развертывание на собственном сервере](#развертывание-на-собственном-сервере)
6. [Оптимизация и мониторинг](#оптимизация-и-мониторинг)

## 🏠 Локальное развертывание

### Требования

- Node.js 18+ (рекомендуется 20+)
- pnpm 10+ (или npm 9+)
- Git

### Установка и запуск

```bash
# Клонирование репозитория
git clone https://github.com/yourusername/green-api-integration.git
cd green-api-integration

# Установка зависимостей
pnpm install

# Запуск в режиме разработки
pnpm dev

# Сборка для продакшена
pnpm build

# Запуск продакшена локально
pnpm start
```

Приложение будет доступно по адресу `http://localhost:3000`

## 🚀 Развертывание на Vercel

Vercel — это оптимальный выбор для развертывания React приложений. Это бесплатно и очень просто.

### Способ 1: Через веб-интерфейс Vercel

1. Перейдите на [vercel.com](https://vercel.com)
2. Нажмите "Sign Up" и создайте аккаунт
3. Авторизуйтесь через GitHub
4. Нажмите "New Project"
5. Выберите ваш репозиторий `green-api-integration`
6. Vercel автоматически определит конфигурацию
7. Нажмите "Deploy"

Приложение будет доступно по адресу вида `https://green-api-integration.vercel.app`

### Способ 2: Через CLI

```bash
# Установка Vercel CLI
npm i -g vercel

# Развертывание
vercel

# Развертывание в продакшен
vercel --prod
```

## 🎨 Развертывание на Netlify

Netlify также предоставляет отличный хостинг для статических сайтов и SPA.

### Способ 1: Через веб-интерфейс

1. Перейдите на [netlify.com](https://netlify.com)
2. Нажмите "Sign up" и создайте аккаунт
3. Авторизуйтесь через GitHub
4. Нажмите "New site from Git"
5. Выберите ваш репозиторий
6. В настройках укажите:
   - **Build command**: `pnpm build`
   - **Publish directory**: `dist/public`
7. Нажмите "Deploy"

### Способ 2: Через CLI

```bash
# Установка Netlify CLI
npm i -g netlify-cli

# Аутентификация
netlify login

# Развертывание
netlify deploy --prod --dir=dist/public
```

## 📄 Развертывание на GitHub Pages

GitHub Pages идеален для портфолио и демонстрационных проектов.

### Настройка

1. Убедитесь, что репозиторий находится на GitHub
2. Перейдите в Settings → Pages
3. В разделе "Source" выберите "GitHub Actions"
4. Создайте файл `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          cache: 'pnpm'

      - name: Install pnpm
        run: npm install -g pnpm

      - name: Install dependencies
        run: pnpm install

      - name: Build
        run: pnpm build

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist/public
```

5. Отправьте изменения на GitHub:

```bash
git add .github/workflows/deploy.yml
git commit -m "Add GitHub Pages deployment workflow"
git push origin main
```

Приложение будет доступно по адресу `https://yourusername.github.io/green-api-integration`

## 🖥️ Развертывание на собственном сервере

### Требования

- Веб-сервер (nginx, Apache, Node.js)
- SSH доступ к серверу
- Домен (опционально)

### Способ 1: Через Node.js

```bash
# На локальной машине
pnpm build

# Загрузите содержимое dist/ на сервер
scp -r dist/ user@your-server.com:/var/www/green-api-integration/

# На сервере
cd /var/www/green-api-integration
npm install
npm start
```

### Способ 2: Через nginx

```bash
# На локальной машине
pnpm build

# Загрузите содержимое dist/public/ на сервер
scp -r dist/public/* user@your-server.com:/var/www/html/green-api-integration/
```

Конфигурация nginx (`/etc/nginx/sites-available/green-api`):

```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/html/green-api-integration;
    index index.html;

    # Перенаправление всех маршрутов на index.html (для SPA)
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Кеширование статических файлов
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Активация конфигурации:

```bash
sudo ln -s /etc/nginx/sites-available/green-api /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Способ 3: Через Docker

Создайте файл `Dockerfile`:

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install
COPY . .
RUN pnpm build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

Сборка и запуск:

```bash
docker build -t green-api-integration .
docker run -p 3000:3000 green-api-integration
```

## ⚙️ Оптимизация и мониторинг

### Оптимизация производительности

1. **Включение gzip сжатия** (nginx):

```nginx
gzip on;
gzip_types text/plain text/css text/javascript application/json;
gzip_min_length 1000;
```

2. **Кеширование браузером**:

Уже настроено в конфигурации nginx выше.

3. **CDN**:

Используйте Cloudflare для ускорения доставки контента:
- Перейдите на [cloudflare.com](https://cloudflare.com)
- Добавьте ваш домен
- Обновите nameservers у регистратора домена

### Мониторинг

1. **Uptime мониторинг**:

Используйте сервисы вроде UptimeRobot или Pingdom для отслеживания доступности.

2. **Логирование ошибок**:

Интегрируйте Sentry для отслеживания ошибок:

```bash
npm install @sentry/react
```

3. **Аналитика**:

Используйте Google Analytics или Plausible для отслеживания трафика.

## 🔒 Безопасность

### Рекомендации

1. **HTTPS**: Всегда используйте HTTPS (Let's Encrypt предоставляет бесплатные сертификаты)
2. **CORS**: Убедитесь, что CORS правильно настроен для GREEN-API
3. **Переменные окружения**: Никогда не коммитьте `.env` файлы
4. **Обновления**: Регулярно обновляйте зависимости (`pnpm update`)

## 🐛 Отладка развертывания

### Проверка сборки

```bash
# Проверка типов TypeScript
pnpm check

# Запуск линтера (если установлен)
pnpm lint

# Проверка размера бандла
pnpm build
```

### Логирование

Проверьте логи сервера:

```bash
# Для Vercel
vercel logs

# Для Netlify
netlify logs

# Для собственного сервера
tail -f /var/log/nginx/error.log
```

## 📞 Поддержка

Если у вас возникли проблемы при развертывании:

1. Проверьте логи ошибок
2. Убедитесь, что все зависимости установлены
3. Проверьте версии Node.js и pnpm
4. Создайте issue на GitHub

---

**Последнее обновление:** 2 декабря 2025 г.
