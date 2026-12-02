import { useState } from 'react'
import courses from './courses.json'
import { useFavorites } from './useFavorites.js'
import SearchBox from './SearchBox.jsx'
import CourseList from './CourseList.jsx'
import DetailPanel from './DetailPanel.jsx'
import FavoritesPanel from './FavoritesPanel.jsx'

export default function App() {
  // Первичное состояние. Все четыре значения независимы друг от друга.
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const favorites = useFavorites()
  const [note, setNote] = useState('')

  // Производные данные: считаются при рендере, в state не хранятся.
  const needle = query.trim().toLowerCase()
  const visible = courses.filter((c) => c.title.toLowerCase().includes(needle))
  // Выбранная запись берётся из полного списка, а не из visible, поэтому
  // карточка остаётся, даже когда курс исчез из фильтра.
  const selected = courses.find((c) => c.id === selectedId) ?? null
  const favoriteCourses = courses.filter((c) => favorites.ids.includes(c.id))

  return (
    <main>
      <h1>Каталог курсов</h1>
      <SearchBox query={query} onChange={setQuery} onClear={() => setQuery('')} />
      <p role="status">Найдено: {visible.length} из {courses.length}</p>
      <CourseList
        courses={visible}
        selectedId={selectedId}
        favoriteIds={favorites.ids}
        onSelect={setSelectedId}
        onToggleFavorite={favorites.toggle}
      />
      <DetailPanel
        course={selected}
        inFilter={selected !== null && visible.includes(selected)}
        onClose={() => setSelectedId(null)}
      />
      <FavoritesPanel courses={favoriteCourses} onClear={favorites.clear} />
      <label>
        Заметка (не связана с каталогом){' '}
        <input value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
    </main>
  )
}
