# MReact-11. Custom hook избранных курсов

React 19.3.1, Vite 8.3.8, Node 24.

```bash
npm install
npm run dev -- --host 127.0.0.1
```

Страница: https://dastan26.github.io/react-homework/MReact-11/

## Что сделал

`useFavorites` возвращает `ids`, `toggle`, `clear`; массив не мутируется, дубликаты невозможны. Hook вызывается один раз в `App`, значения передаются в `CourseList` и `FavoritesPanel`. Два независимых вызова hook дали бы два отдельных `useState`, поэтому общее состояние держит общий родитель.
