import { useCallback, useState } from 'react'
import courses from './courses.json'
import CoursePicker from './CoursePicker.jsx'

// Стабильная ссылка: объект создан один раз, вне компонента.
const STABLE_OPTIONS = { compact: true }

// Добавляет id, не читая selected из замыкания, поэтому устаревшего состояния нет.
const addId = (prev, id) => (prev.includes(id) ? prev : [...prev, id])

export default function App() {
  const [selected, setSelected] = useState([])
  const [clicks, setClicks] = useState(0) // не связан с выбором

  // 1. Новая функция при каждом render
  const plainSelect = (id) => setSelected((prev) => addId(prev, id))

  // 2. Одна функция между рендерами; deps пусты, так как внутри только функциональное обновление
  const stableSelect = useCallback((id) => setSelected((prev) => addId(prev, id)), [])

  return (
    <main>
      <h1>Стабильный callback и memo</h1>
      <button onClick={() => setClicks(clicks + 1)}>Счётчик: {clicks}</button>
      <p>Выбрано: {selected.join(', ') || 'ничего'}</p>

      <CoursePicker label="A: новая функция" courses={courses}
        onSelect={plainSelect} options={STABLE_OPTIONS} />
      <CoursePicker label="B: useCallback + стабильный options" courses={courses}
        onSelect={stableSelect} options={STABLE_OPTIONS} />
      <CoursePicker label="C: useCallback + новый options каждый render" courses={courses}
        onSelect={stableSelect} options={{ compact: true }} />
    </main>
  )
}
