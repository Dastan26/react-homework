export default function FavoritesPanel({ courses, favoriteIds, onClear }) {
  const favorites = courses.filter((c) => favoriteIds.includes(c.id))
  return (
    <aside aria-label="Избранное">
      <h2>Избранное: {favorites.length}</h2>
      <ul>
        {favorites.map((c) => (
          <li key={c.id}>{c.title}</li>
        ))}
      </ul>
      <button type="button" onClick={onClear} disabled={favorites.length === 0}>
        Очистить
      </button>
    </aside>
  )
}
