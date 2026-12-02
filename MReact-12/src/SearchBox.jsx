export default function SearchBox({ query, onChange, onClear }) {
  return (
    <div>
      <input
        type="search"
        aria-label="Поиск по названию"
        placeholder="Поиск по названию"
        value={query}
        onChange={(e) => onChange(e.target.value)}
      />
      <button type="button" onClick={onClear}>Очистить поиск</button>
    </div>
  )
}
