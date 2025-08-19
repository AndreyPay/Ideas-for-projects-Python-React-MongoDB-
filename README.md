

### 💡 Менеджер идей проектов

Fullstack веб-приложение для создания и управления идеями проектов. Построено на стеке React + Flask + MongoDB с контейнеризацией через Docker.

---

### 🚀 Основные возможности

- ✅ **Добавление идей** - простой интерфейс для внесения новых проектных идей
- 📋 **Просмотр списка** - удобное отображение всех сохраненных идей
- 🗑️ **Удаление записей** - возможность убирать неактуальные идеи
- 🔄 **Real-time обновления** - автоматическое обновление интерфейса
- 🐳 **Кросс-платформенность** - запуск через Docker на любой системе

---

### 🛠 Технологический стек

- **Frontend**: React + Vite
- **Backend**: Flask (Python) + Gunicorn
- **Database**: MongoDB
- **Containerization**: Docker + Docker Compose
- **CORS**: Flask-CORS для межсерверного взаимодействия

---

### 📦 Установка и запуск

**Предварительные требования:**
- Docker
- Docker Compose

**Шаги развертывания:**

1. Клонируйте репозиторий:
```bash
git clone https://github.com/AndreyPay/Ideas-for-projects-Python-React-MongoDB-.git
cd Ideas-for-projects-Python-React-MongoDB-
```

2. Запустите все сервисы:
```bash
docker-compose up --build
```

3. Приложение будет доступно по адресам:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

---

### ⚙️ Основные команды Docker

```bash
# Запуск всех сервисов
docker-compose up --build

# Запуск в фоновом режиме
docker-compose up -d

# Остановка всех контейнеров
docker-compose down

# Просмотр логов
docker-compose logs

# Пересборка конкретного сервиса
docker-compose build frontend
docker-compose build backend
```

---

### 🤝 Вклады приветствуются!
Если вы хотите улучшить проект новыми функциями, делайте форк репозитория.

---
