export default function FavoritesPanel({ courses, onClear }) {
  return (
    <aside aria-label="Избранное">
      <h2>Избранное: {courses.length}</h2>
      <ul>
        {courses.map((c) => <li key={c.id}>{c.title}</li>)}
      </ul>
      <button type="button" onClick={onClear} disabled={courses.length === 0}>
        Очистить избранное
      </button>
    </aside>
  )
}
