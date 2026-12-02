import { useMemo, useRef } from 'react'
import { sortItems, timed } from './data.js'

function View({ title, sorted, stats }) {
  return (
    <section>
      <h2>{title}</h2>
      <p>
        Сортировок: {stats.runs}, всего {stats.ms.toFixed(1)} мс
      </p>
      <ol>
        {sorted.slice(0, 5).map((c) => (
          <li key={c.id}>{c.title} ({c.seats})</li>
        ))}
      </ol>
    </section>
  )
}

export function PlainPanel({ items, sortKey, dir }) {
  const stats = useRef({ runs: 0, ms: 0 }).current
  const sorted = timed(stats, () => sortItems(items, sortKey, dir))
  return <View title="Без useMemo" sorted={sorted} stats={stats} />
}

export function MemoPanel({ items, sortKey, dir }) {
  const stats = useRef({ runs: 0, ms: 0 }).current
  const sorted = useMemo(
    () => timed(stats, () => sortItems(items, sortKey, dir)),
    [items, sortKey, dir, stats],
  )
  return <View title="С useMemo" sorted={sorted} stats={stats} />
}
