export default function CourseList({ courses, favoriteIds, onToggle }) {
  return (
    <ul>
      {courses.map((c) => (
        <li key={c.id}>
          {c.title}{' '}
          <button type="button" onClick={() => onToggle(c.id)}>
            {favoriteIds.includes(c.id) ? '★ Убрать' : '☆ В избранное'}
          </button>
        </li>
      ))}
    </ul>
  )
}
