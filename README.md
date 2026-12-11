# Two Compose

Тестовый проект для Job4j Deploy. Корневой `compose.yaml` собирает Go API и React в отдельные контейнеры. React вызывает `/api/greeting`, а Nginx передаёт запрос Go API внутри сети Compose.

```sh
docker compose build
docker compose up -d --wait
```

На хосте откройте `http://127.0.0.1:18082/`. На странице появятся приветствие React и ответ Go API. Для просмотра с другого компьютера можно пробросить этот порт через SSH.

В Job4j Deploy используйте ссылку `git@github.com:peterarsentev/two_compose.git`. После публикации файлов в ветке `main` кнопка Run скачает их, соберёт образы и запустит контейнеры.
