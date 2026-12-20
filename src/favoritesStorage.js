const KEY = 'favorites'

// Читає обране з localStorage. Якщо там нічого немає або лежить не масив
// у форматі JSON, повертає порожній список, щоб застосунок не впав.
export function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export function saveFavorites(favorites) {
  localStorage.setItem(KEY, JSON.stringify(favorites))
}
