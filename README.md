# Playwright: тестирование Wikipedia

Набор сквозных тестов для существующего веб-сервиса [Wikipedia](https://en.wikipedia.org/). Тест проверяет главную страницу, поиск по форме и переход к статье Playwright.

## Запуск

```bash
npm ci
npx playwright install chromium
npm test
```

Для просмотра HTML-отчёта:

```bash
npm run test:report
```

## Результат

Скриншот отчёта Playwright после успешного запуска:

![Успешный запуск теста Playwright](screenshots/playwright-tests-passed.png)

Сценарий в `tests/wikipedia-search.spec.js` проверяет:

1. Заголовок вкладки и приветственный текст главной страницы.
2. Поиск по слову `Playwright` через поисковую форму.
3. Переход на страницу статьи и отображение её заголовка.
