import { useState } from 'react'
import { items } from './data.js'
import { PlainPanel, MemoPanel } from './SortedPanel.jsx'

export default function App() {
  const [sortKey, setSortKey] = useState('title')
  const [dir, setDir] = useState('asc')
  const [clicks, setClicks] = useState(0) // не связан с сортировкой

  return (
    <main>
      <h1>Цена useMemo: {items.length} записей</h1>
      <select value={sortKey} onChange={(e) => setSortKey(e.target.value)}>
        <option value="title">По названию</option>
        <option value="seats">По местам</option>
      </select>
      <button onClick={() => setDir(dir === 'asc' ? 'desc' : 'asc')}>
        Направление: {dir}
      </button>
      <button onClick={() => setClicks(clicks + 1)}>Счётчик: {clicks}</button>
      <PlainPanel items={items} sortKey={sortKey} dir={dir} />
      <MemoPanel items={items} sortKey={sortKey} dir={dir} />
    </main>
  )
}
