export default function DetailPanel({ course, inFilter, onClose }) {
  if (!course) return <aside><p>Курс не выбран.</p></aside>
  return (
    <aside aria-label="Выбранный курс">
      <h2>{course.title}</h2>
      <p>{course.category}, мест: {course.seats}</p>
      {!inFilter && <p>Курс не входит в текущий поиск, но остаётся выбранным.</p>}
      <button type="button" onClick={onClose}>Снять выбор</button>
    </aside>
  )
}
