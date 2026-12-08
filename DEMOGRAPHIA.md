# Demographia.net — Mellstroy

Ветка `demographia-mellstroy` содержит утверждённый дизайн Mellstroy, настроенный для `https://demographia.net`.

## Что менять

- `site-config.mjs`: домен, общая CTA-ссылка и карточки предложений.
- `content.mjs`: русские и локализованные тексты.
- `styles.css`: утверждённый дизайн.
- `vercel.json`: миграционные маршруты, старые URL и `/go/reg`.
- `build.mjs`: генерация страниц, sitemap и robots.txt.

## Проверка

```bash
npm run check
npm run verify
```

Проект Vercel должен собираться из ветки `demographia-mellstroy`, команда `npm run build`, каталог `dist`. Не меняй ветку `main`: она остаётся исходником отдельного Mellstroy.me.
