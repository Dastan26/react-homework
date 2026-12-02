import { useState } from 'react'
import courses from './courses.json'
import FilterPanel from './FilterPanel.jsx'
import CourseList from './CourseList.jsx'

const CATEGORIES = ['frontend', 'fullstack', 'quality']

export default function App() {
  // Единственный владелец фильтров — ближайший общий родитель панели и списка.
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')

  // Производные данные: считаются при каждом рендере, в state не дублируются.
  const needle = query.trim().toLowerCase()
  const visible = courses.filter(
    (c) =>
      c.title.toLowerCase().includes(needle) &&
      (category === 'all' || c.category === category),
  )

  const reset = () => {
    setQuery('')
    setCategory('all')
  }

  return (
    <main>
      <h1>Каталог курсов</h1>
      <FilterPanel
        query={query}
        category={category}
        categories={CATEGORIES}
        count={visible.length}
        onQueryChange={setQuery}
        onCategoryChange={setCategory}
        onReset={reset}
      />
      <CourseList courses={visible} onReset={reset} />
    </main>
  )
}
