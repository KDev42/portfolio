# Портфолио проектов

Статический сайт-портфолио с карточками проектов для публикации на **GitHub Pages**.

## Структура проекта

- `index.html` — основная страница с карточками проектов и модальным окном описания
- `styles.css` — оформление и адаптивная верстка
- `app.js` — рендер карточек, галереи скриншотов и модального окна описания
- `data/projects.js` — список проектов, теги, скриншоты и характеристики
- `assets/videos/` — демонстрационные видеоролики проектов
- `assets/images/` — обложки/постеры для карточек

## Как добавить новый проект

Добавьте новый объект в массив `window.PORTFOLIO_PROJECTS` в файле `data/projects.js` (с полями `id`, `title`, `category`, `platforms`, `shortDescription`, `fullDescription`, `video`, `poster`, `highlights`, `sections`).

## Публикация на GitHub Pages

1. Закоммитьте файлы и отправьте в ветку `main`:
   ```bash
   git add .
   git commit -m "Add portfolio site and Analog Electronics project"
   git push -u origin main
   ```
2. В настройках репозитория на GitHub откройте **Settings → Pages**.
3. В разделе **Build and deployment** выберите **Deploy from a branch**, ветку `main` и папку `/ (root)`.
4. После публикации сайт будет доступен по адресу вида `https://kdev42.github.io/portfolio/`.
