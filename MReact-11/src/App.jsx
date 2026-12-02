import courses from './courses.json'
import { useFavorites } from './useFavorites.js'
import CourseList from './CourseList.jsx'
import FavoritesPanel from './FavoritesPanel.jsx'

export default function App() {
  // Единственный вызов hook: общий владелец состояния для списка и панели.
  const { ids, toggle, clear } = useFavorites()

  return (
    <main>
      <h1>Избранные курсы</h1>
      <CourseList courses={courses} favoriteIds={ids} onToggle={toggle} />
      <FavoritesPanel courses={courses} favoriteIds={ids} onClear={clear} />
    </main>
  )
}
