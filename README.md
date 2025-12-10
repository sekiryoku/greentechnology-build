# Green Technology - Production Build

Этот репозиторий содержит готовую production сборку проекта Green Technology.

## Установка на сервере

### 1. Клонируйте репозиторий
```bash
git clone https://github.com/sekiryoku/greentechnology-build.git
cd greentechnology-build
```

### 2. Установите зависимости
```bash
npm install --production
```

### 3. Запустите приложение
```bash
npm start
```

Приложение будет доступно на порту 3000.

## Использование с PM2

Для автоматического перезапуска и управления процессом:

```bash
# Установите PM2 (если еще не установлен)
npm install -g pm2

# Запустите приложение
pm2 start npm --name "greentechnology" -- start

# Сохраните конфигурацию для автозапуска
pm2 save
pm2 startup
```

## Переменные окружения

Создайте файл `.env.local` со следующими переменными (если требуется):

```env
# Добавьте необходимые переменные окружения
```

## Обновление билда

Когда появится новая версия:

```bash
git pull origin main
npm start
```

## Требования

- Node.js 18+ или 20+
- 1GB RAM минимум
- Linux/Unix сервер

## Порты

По умолчанию приложение использует порт 3000. Для изменения порта:

```bash
PORT=8080 npm start
```
