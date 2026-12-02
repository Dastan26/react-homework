# MReact-09. Цена useMemo

React 19.3.1, Vite 8.3.8, Node 24.

```bash
npm install
npm run dev -- --host 127.0.0.1
```

Страница: https://dastan26.github.io/react-homework/MReact-09/

## Что сделал

2000 записей генерируются из `courses.json` с уникальными id. `PlainPanel` сортирует при каждом рендере, `MemoPanel` — через `useMemo` с зависимостями `[items, sortKey, dir, stats]`. Сортируется копия, исходный массив не меняется. Несвязанный счётчик в `App` показывает разницу по числу сортировок и времени. StrictMode отключён, чтобы он не удваивал рендеры. Среда и наблюдения: заполняются по результатам запуска.
