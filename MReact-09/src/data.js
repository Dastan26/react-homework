import courses from './courses.json'

// 2000 записей на основе courses.json; id уникальны за счёт индекса.
export const items = Array.from({ length: 2000 }, (_, i) => {
  const base = courses[i % courses.length]
  return {
    ...base,
    id: `${base.id}-${i}`,
    title: `${base.title} ${i + 1}`,
    seats: (i * 7) % 50,
  }
})

// Возвращает новый массив: исходный не мутируется.
export const sortItems = (list, key, dir) => {
  const sign = dir === 'asc' ? 1 : -1
  return [...list].sort((a, b) =>
    key === 'title'
      ? sign * a.title.localeCompare(b.title, 'ru', { numeric: true })
      : sign * (a.seats - b.seats),
  )
}

// Выполняет вычисление и копит число запусков и суммарное время.
export const timed = (stats, compute) => {
  const t0 = performance.now()
  const result = compute()
  stats.runs += 1
  stats.ms += performance.now() - t0
  return result
}
