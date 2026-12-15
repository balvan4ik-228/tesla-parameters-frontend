# Лабораторная работа №7. Адаптивность и PWA

Первая сборка работает как гостевое PWA на [GitHub Pages](https://balvan4ik-228.github.io/tesla-parameters-frontend/). Плитка и лента используют локальные mock-данные, поэтому после первого открытия доступна работа без сети. Маршруты в хэше работают при открытии карточки по сохранённой ссылке. Фильтр хранится в Redux и сохраняется при возврате из ленты.

В плитке одна колонка до 360 px, две от 360 px, три от 640 px и четыре от 960 px. Изображения карточек имеют пропорции 4:3 и высоту до 224 px. Лента на широком экране ограничена 900 px, а формы входа и добавления — 620 px.

## Публикация mock-сборки

```powershell
npm.cmd ci
npm.cmd run deploy
```

Команда собирает `dist-pages` в режиме `pages` и публикует её в ветку `gh-pages`. Источник GitHub Pages — корень этой ветки. Для локальной серверной сборки используется отдельный каталог `dist`.

## HTTPS в локальной сети

Запусти PostgreSQL, Redis, MinIO и NestJS из проекта `tesla-parameters`. Телефон и ноутбук должны быть в одной сети. На Windows адрес Wi-Fi можно узнать через `ipconfig`.

```powershell
npm.cmd run cert:lan -- 192.168.1.4
npm.cmd run build
npm.cmd run serve:https
```

Подставь фактический адрес ноутбука. Открывай `https://<IP-ноутбука>:8443`. Node.js обслуживает сборку через Vite Preview и пересылает `/api` в NestJS на порт 3000, а `/s3` — в MinIO на порт 9000. `.certs/ca.pem` — публичный сертификат локального центра. Чтобы телефон принимал TLS, добавь этот сертификат в доверенные на тестовом устройстве. Закрытые ключи остаются в игнорируемой папке `.certs`.

## Диаграмма развёртывания

```mermaid
flowchart LR
  subgraph Phone["Телефон или браузер"]
    UI["React, Redux Toolkit и Service Worker"]
  end
  subgraph GitHub["GitHub Pages"]
    Static["Веб-сервер статики и mock-сборка"]
  end
  subgraph Laptop["Ноутбук в локальной сети"]
    Proxy["Node.js / Vite Preview: статика и обратный прокси"]
    API["NestJS: /api/parameters и /api/drivers"]
    SQL[("PostgreSQL")]
    Redis[("Redis: сессии")]
    S3[("MinIO: tesla-parameters")]
  end
  UI -->|"HTTPS · статика, manifest, service worker"| Static
  UI -->|"HTTPS :8443 · статика, /api, /s3"| Proxy
  Proxy -->|"HTTP :3000 · REST JSON и multipart"| API
  Proxy -->|"HTTP :9000 · GET объектов"| S3
  API -->|"TCP · PostgreSQL :15432 с хоста"| SQL
  API -->|"TCP · RESP :6379"| Redis
  API -->|"HTTP · S3 :9000"| S3
```

## Контрольные вопросы

- **Flux.** Действие передаётся в хранилище, меняется состояние, интерфейс отображает новую версию состояния. Поток данных однонаправленный.
- **Redux.** `dispatch` передаёт action. Middleware может обработать действие до reducer. Reducer вычисляет новое состояние, store хранит его, подписчики получают обновление. `createAsyncThunk` отправляет события начала, успеха или ошибки запроса.
- **PWA и Tauri.** PWA устанавливается браузером и работает на веб-платформе через manifest и service worker. Tauri собирает приложение с системным WebView и нативной частью для доступа к возможностям ОС. Нативное приложение также можно писать на платформенном стеке.
- **GitHub Pages.** Хостинг статических файлов из репозитория или GitHub Actions. Здесь он отдаёт собранный React и mock-медиа. NestJS, PostgreSQL, Redis и MinIO работают на ноутбуке.

[Методические указания лабораторной №7](https://github.com/iu5git/Web/blob/main/tutorials/pwa/PWA.md)
