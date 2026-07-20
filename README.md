# WordPress на Docker Compose

## Запуск

1. Убедитесь, что Docker установлен и запущен
2. В терминале выполните:

```bash
# Запустить контейнеры в фоновом режиме
docker-compose up -d

# Или если используете Docker Compose v2+
docker compose up -d
```

3. Откройте http://localhost:8080 в браузере

## Остановка

```bash
docker-compose down
```

## Пересборка после изменений

```bash
docker-compose up -d --build
```

## Просмотр логов

```bash
docker-compose logs -f
```

## Данные

- WordPress файлы: `./wordpress`
- База данных: именованный том Docker `db_data`

## Параметры подключения к БД

- Host: `db` (изнутри Docker) или `localhost:8080` (WordPress)
- User: `wordpress`
- Password: `wordpress`
- Database: `wordpress`