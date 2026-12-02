export default function FilterPanel({
  query, category, categories, count,
  onQueryChange, onCategoryChange, onReset,
}) {
  return (
    <section aria-label="Фильтры">
      <input
        type="search"
        placeholder="Поиск по названию"
        aria-label="Поиск по названию"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
      <select
        aria-label="Категория"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="all">Все категории</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <button type="button" onClick={onReset}>Сбросить</button>
      <p role="status">Найдено: {count}</p>
    </section>
  )
}
