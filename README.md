# Каталог серіалів

Індивідуальне завдання з курсу «Розробка вебзастосунків на React».
**Заявлений рівень: D.**

Застосунок показує серіали з [TVmaze API](https://www.tvmaze.com/api): можна
шукати за назвою, відкрити сторінку серіалу й додати його в обране. Обране
зберігається в `localStorage`. Назви й описи серіалів API віддає англійською.

Адреса на Vercel: https://tv-catalog-pi.vercel.app/

## Як запустити

```bash
npm install
npm run dev
```

Застосунок відкриється на http://localhost:5173. Інші команди:
`npm run lint`, `npm run format:check`, `npm run build`.

## Маршрути

| Адреса       | Сторінка                                         |
| ------------ | ------------------------------------------------ |
| `/`          | серіали з найвищим рейтингом; `/?q=назва`: пошук |
| `/shows/:id` | деталі серіалу, `id` береться з адреси           |
| `/favorites` | обране                                           |
| `*`          | сторінка 404                                     |

## Дерево компонентів

```mermaid
flowchart TD
  App --> Header
  App -->|"/"| HomePage
  App -->|"/shows/:id"| ShowPage
  App -->|"/favorites"| FavoritesPage
  App -->|"*"| NotFoundPage
  HomePage --> SearchForm
  HomePage --> ShowResults
  ShowResults --> Loading
  ShowResults --> ErrorMessage
  ShowResults -->|"без запиту"| Showcase
  ShowResults -->|"результати пошуку"| ShowList
  Showcase --> HeroBanner
  Showcase --> ShowList
  HeroBanner --> FavoriteButton
  FavoritesPage --> ShowList
  ShowList --> ShowCard["ShowCard × N"]
  ShowCard --> FavoriteButton
  ShowPage --> ShowDetails
  ShowDetails --> Loading
  ShowDetails --> ErrorMessage
  ShowDetails --> FavoriteButton
```

## Що зроблено

**Рівень E**

- компоненти отримують дані через пропси; обране живе в стані `App`, бо його
  читають і `Header`, і сторінки;
- `useEffect` в `App` записує обране в `localStorage`;
- `SearchForm`: керована форма; списки мають ключі `show.id`.

**Рівень D**

- React Router: чотири маршрути, серед них маршрут із параметром і 404;
  `vercel.json` спрямовує всі адреси на `index.html`;
- запити зібрано в `src/api/tvmaze.js`. Головна сторінка бере першу сторінку
  списку API (до 240 серіалів) і бере 80 з найвищим рейтингом: перший —
  у банері, решта — у стрічках за жанрами;
- `ShowResults` і `ShowDetails` показують завантаження, помилку з кнопкою
  повтору й порожній результат;
- `AbortController` в очищенні ефекту скасовує запит, коли змінюється
  параметр або компонент зникає зі сторінки.

## Використання AI

Код застосунку, стилі й цей README написав AI-агент Claude Code (Anthropic) за
умовами завдання. Він також перевірив застосунок у браузері.
