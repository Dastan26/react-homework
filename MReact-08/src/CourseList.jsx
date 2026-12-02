export default function CourseList({ courses, onReset }) {
  if (courses.length === 0) {
    return (
      <div role="note">
        <p>Ничего не найдено.</p>
        <button type="button" onClick={onReset}>Сбросить фильтры</button>
      </div>
    )
  }
  return (
    <ul>
      {courses.map((c) => (
        <li key={c.id}>
          <strong>{c.title}</strong> — {c.category}, мест: {c.seats}
        </li>
      ))}
    </ul>
  )
}
