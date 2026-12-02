import { useCallback, useState } from 'react'

export const useFavorites = () => {
  const [ids, setIds] = useState([])

  // Новый массив на каждое изменение, без мутации; дубликаты невозможны.
  const toggle = useCallback((id) => {
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }, [])

  const clear = useCallback(() => setIds([]), [])

  return { ids, toggle, clear }
}
