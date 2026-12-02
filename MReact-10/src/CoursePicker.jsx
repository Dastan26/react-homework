import { memo, useRef } from 'react'

// memo пропускает рендер, только если ВСЕ props равны по Object.is:
// label, courses, onSelect и options.
const CoursePicker = memo(function CoursePicker({ label, courses, onSelect, options }) {
  const renders = useRef(0)
  renders.current += 1

  return (
    <section>
      <h2>{label}</h2>
      <p>Рендеров: {renders.current}</p>
      <div>
        {courses.map((c) => (
          <button key={c.id} type="button" onClick={() => onSelect(c.id)}>
            {options.compact ? c.id : c.title}
          </button>
        ))}
      </div>
    </section>
  )
})

export default CoursePicker
