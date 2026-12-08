# Marvel Snap Forum

Сайт с инструментами сообщества: https://daniladenisov1407.github.io/MarvelSnapForum/

| Страница | Что делает |
|---|---|
| `index.html` | Главная с кнопками на все инструменты |
| `variant/` | Генератор карточек варианта или набора (PNG 615×850 → 1230×1700) |
| `deck/` | Конструктор колод: код для игры, ссылка, PNG, сохранённые колоды |
| `snap21/` | «Снап 21» — блэкджек на картах Marvel Snap |
| `slot/` | «Слот у Баки» — слот-машина с вариантами карт |
| `clan/` | Статистика клана (история из Google-таблицы + файлы сохранения игры) |
| `jSONindex.html` | Старый адрес, перенаправляет на `clan/` |

## Данные

`data/cards.json` — база карт (имя, цена, сила, способность, арт, варианты).
GitHub Actions обновляет её раз в сутки (`.github/workflows/update-cards.yml` → `scripts/update-cards.mjs`).
Запустить вручную: вкладка **Actions → Update cards → Run workflow**.

`assets/cards/` — уменьшенные арты карт (для конструктора колод и картинки колоды).
Для новых карт без локального арта берётся картинка с marvelsnapzone.com.

## Адрес без папки

Чтобы главная открывалась по `https://daniladenisov1407.github.io/MarvelSnapForum.html`,
файл `MarvelSnapForum.html` (копия `index.html`) лежит в корне репозитория `daniladenisov1407.github.io`.
Все ссылки в нём абсолютные (`/MarvelSnapForum/...`), поэтому он работает и там, и здесь.
