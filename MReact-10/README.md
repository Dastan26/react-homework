# MReact-10. Стабильный callback и memo

React 19.3.1, Vite 8.3.8, Node 24.

```bash
npm install
npm run dev -- --host 127.0.0.1
```

Страница: https://dastan26.github.io/react-homework/MReact-10/

## Что сделал

`CoursePicker` обёрнут в `memo`. Три варианта: A — новая функция на каждом render, B — `useCallback` и стабильный `options`, C — `useCallback`, но новый объект `options` на каждом render. `memo` сравнивает все props через `Object.is`, поэтому в C компонент перерисовывается при стабильном callback. Выбор добавляется функциональным обновлением `setSelected(prev => ...)`, устаревшего состояния нет. StrictMode отключён ради честных счётчиков.
