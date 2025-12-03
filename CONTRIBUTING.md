# Рекомендации для разработчиков

Спасибо за интерес к проекту GREEN-API Integration Platform! Этот документ содержит рекомендации и лучшие практики для работы с проектом.

## 🎯 Принципы разработки

### Дизайн-философия

Проект следует философии **Modern Minimalist with Technical Precision**:

- **Функциональность превыше всего**: Каждый элемент должен служить цели
- **Чистота кода**: Читаемость и поддерживаемость критичны
- **Производительность**: Оптимизация для быстрой загрузки и работы
- **Доступность**: Поддержка клавиатурной навигации и скринридеров

### Цветовая схема

- **Первичный**: Глубокий сланцево-синий (#1e293b)
- **Акцент**: Изумрудно-зеленый (#10b981)
- **Нейтральный**: Оттенки серого для фона и текста

## 🛠️ Настройка окружения разработки

### Требования

- Node.js 18+ (рекомендуется 20+)
- pnpm 10+ (или npm 9+)
- Git
- Любой текстовый редактор (VS Code рекомендуется)

### Установка

```bash
# Клонирование репозитория
git clone https://github.com/yourusername/green-api-integration.git
cd green-api-integration

# Установка зависимостей
pnpm install

# Запуск dev сервера
pnpm dev

# Открыть в браузере
# http://localhost:3000
```

### VS Code расширения (рекомендуются)

- **ES7+ React/Redux/React-Native snippets** (dsznajder.es7-react-js-snippets)
- **Tailwind CSS IntelliSense** (bradlc.vscode-tailwindcss)
- **TypeScript Vue Plugin** (vue.vscode-typescript-vue-plugin)
- **Prettier - Code formatter** (esbenp.prettier-vscode)
- **ESLint** (dbaeumer.vscode-eslint)

## 📝 Стиль кода

### TypeScript

```typescript
// ✅ Хорошо: Четкие типы, понятные имена
interface ApiResponse {
  method: string;
  timestamp: string;
  status: 'success' | 'error' | 'loading';
  data?: unknown;
  error?: string;
}

// ❌ Плохо: Неясные типы, сокращенные имена
interface ApiResp {
  m: string;
  ts: string;
  s: string;
  d?: any;
  e?: string;
}
```

### React компоненты

```typescript
// ✅ Хорошо: Функциональный компонент с типами
interface ButtonProps {
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}

export function MyButton({ onClick, disabled, children }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

// ❌ Плохо: Неправильное использование пропсов
export function MyButton(props: any) {
  return <button {...props}>{props.children}</button>;
}
```

### Tailwind CSS

```typescript
// ✅ Хорошо: Использование утилит и компонентов
<div className="bg-card text-card-foreground rounded-lg border border-border shadow-sm hover:shadow-md transition-shadow">
  Content
</div>

// ❌ Плохо: Смешивание Tailwind и custom CSS
<div className="bg-card" style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
  Content
</div>
```

## 🔄 Рабочий процесс

### Создание новой функции

1. **Создайте ветку**:
```bash
git checkout -b feature/my-feature
```

2. **Разработайте функцию**:
   - Следуйте стилю кода
   - Добавьте комментарии где необходимо
   - Тестируйте в браузере

3. **Форматируйте код**:
```bash
pnpm format
```

4. **Проверьте типы**:
```bash
pnpm check
```

5. **Создайте коммит**:
```bash
git add .
git commit -m "feat: add my feature"
```

6. **Отправьте на GitHub**:
```bash
git push origin feature/my-feature
```

7. **Создайте Pull Request**:
   - Опишите изменения
   - Добавьте скриншоты если нужно
   - Запросите review

### Соглашение о коммитах

Используйте следующий формат для коммитов:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Типы:**
- `feat`: Новая функция
- `fix`: Исправление ошибки
- `docs`: Изменения документации
- `style`: Форматирование, отсутствие логики
- `refactor`: Переработка кода
- `perf`: Улучшение производительности
- `test`: Добавление тестов
- `chore`: Обновление зависимостей

**Примеры:**

```
feat(api): add sendFileByUrl method

Implement file upload functionality using GREEN-API sendFileByUrl method.
Includes validation and error handling.

Closes #123
```

```
fix(ui): correct button hover state

Fix button hover state not applying correct color.
```

## 🧪 Тестирование

### Ручное тестирование

1. Проверьте все четыре метода API
2. Тестируйте с различными входными данными
3. Проверьте обработку ошибок
4. Тестируйте на мобильных устройствах
5. Проверьте доступность (Tab навигация)

### Автоматизированное тестирование (рекомендуется)

```bash
# Запуск тестов
pnpm test

# Запуск тестов в watch режиме
pnpm test:watch

# Проверка покрытия
pnpm test:coverage
```

## 📚 Структура файлов

### Добавление новой страницы

1. Создайте файл в `client/src/pages/`:
```typescript
// client/src/pages/MyPage.tsx
export default function MyPage() {
  return (
    <div className="min-h-screen">
      {/* Содержимое */}
    </div>
  );
}
```

2. Добавьте маршрут в `client/src/App.tsx`:
```typescript
import MyPage from './pages/MyPage';

function Router() {
  return (
    <Switch>
      <Route path="/my-page" component={MyPage} />
      {/* ... */}
    </Switch>
  );
}
```

### Добавление нового компонента

1. Создайте файл в `client/src/components/`:
```typescript
// client/src/components/MyComponent.tsx
interface MyComponentProps {
  title: string;
  onClick: () => void;
}

export function MyComponent({ title, onClick }: MyComponentProps) {
  return (
    <div onClick={onClick}>
      {title}
    </div>
  );
}
```

2. Экспортируйте из `client/src/components/index.ts` (если используется):
```typescript
export { MyComponent } from './MyComponent';
```

## 🎨 Дизайн-решения

### Добавление новых цветов

Обновите `client/src/index.css`:

```css
:root {
  --my-color: #123456;
}

.dark {
  --my-color: #654321;
}
```

Используйте в компонентах:
```typescript
<div className="bg-[var(--my-color)]">Content</div>
```

### Добавление новых шрифтов

1. Добавьте импорт в `client/src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=MyFont:wght@400;700&display=swap');
```

2. Используйте в компонентах:
```typescript
<h1 className="font-[MyFont]">Title</h1>
```

## 🚀 Развертывание

### Перед развертыванием

1. Убедитесь, что все тесты проходят
2. Проверьте производительность (`pnpm build`)
3. Проверьте все функции в браузере
4. Обновите документацию если нужно

### Развертывание на Vercel

```bash
vercel --prod
```

### Развертывание на Netlify

```bash
netlify deploy --prod --dir=dist/public
```

## 📖 Документация

### Обновление README

Если вы добавляете новые функции, обновите README.md:

1. Добавьте описание функции
2. Добавьте примеры использования
3. Обновите таблицу содержания
4. Обновите таблицу технологий если нужно

### Обновление DEPLOYMENT.md

Если вы добавляете новый способ развертывания:

1. Добавьте новый раздел
2. Предоставьте пошаговые инструкции
3. Добавьте примеры конфигурации
4. Обновите таблицу содержания

## 🐛 Отладка

### Включение debug режима

Используйте браузерную консоль:

```javascript
// В консоли браузера
localStorage.setItem('debug', 'true');
location.reload();
```

### Проверка сетевых запросов

1. Откройте DevTools (F12)
2. Перейдите на вкладку Network
3. Выполните действие
4. Проверьте запросы и ответы

### Проверка производительности

```bash
# Анализ размера бандла
pnpm build
# Проверьте размеры в dist/

# Профилирование React компонентов
# Используйте React DevTools расширение
```

## 💡 Советы и трюки

### Быстрая разработка

- Используйте `pnpm dev` для горячей перезагрузки
- Используйте VS Code расширения для автодополнения
- Используйте Chrome DevTools для отладки

### Оптимизация производительности

- Используйте `useMemo` для дорогостоящих вычислений
- Используйте `useCallback` для стабилизации функций
- Ленивая загрузка компонентов с `React.lazy`

### Лучшие практики

- Всегда добавляйте типы для пропсов
- Используйте семантический HTML
- Добавляйте alt текст для изображений
- Тестируйте на доступность

## 📞 Получение помощи

Если у вас есть вопросы:

1. Проверьте документацию (README.md, DEPLOYMENT.md)
2. Создайте issue на GitHub
3. Свяжитесь с командой разработки

## 📄 Лицензия

Все вклады должны соответствовать MIT лицензии.

---

**Спасибо за вклад в проект!** 🙏
