export default function CourseList({
  courses, selectedId, favoriteIds, onSelect, onToggleFavorite,
}) {
  if (courses.length === 0) return <p>Ничего не найдено.</p>
  return (
    <ul>
      {courses.map((c) => (
        <li key={c.id}>
          <button type="button" aria-pressed={c.id === selectedId} onClick={() => onSelect(c.id)}>
            {c.title}
          </button>{' '}
          <button type="button" onClick={() => onToggleFavorite(c.id)}>
            {favoriteIds.includes(c.id) ? '★' : '☆'}
          </button>
        </li>
      ))}
    </ul>
  )
}
