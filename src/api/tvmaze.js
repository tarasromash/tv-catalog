const BASE_URL = 'https://api.tvmaze.com'

// fetch відхиляє проміс лише через збій мережі, тож відповіді 404 чи 500
// перетворюємо на помилку самі. Статус потрібен сторінці деталей.
async function request(path, signal) {
  const response = await fetch(`${BASE_URL}${path}`, { signal })
  if (!response.ok) {
    const error = new Error(`Сервер відповів статусом ${response.status}`)
    error.status = response.status
    throw error
  }
  return response.json()
}

// Перша сторінка каталогу: 80 серіалів з найвищим рейтингом
export async function getTopShows(signal) {
  const shows = await request('/shows?page=0', signal)
  return shows
    .sort((a, b) => (b.rating.average ?? 0) - (a.rating.average ?? 0))
    .slice(0, 80)
}

// Пошук повертає масив { score, show }, а списку потрібні лише серіали
export async function searchShows(query, signal) {
  const results = await request(
    `/search/shows?q=${encodeURIComponent(query)}`,
    signal,
  )
  return results.map((result) => result.show)
}

export function getShow(id, signal) {
  return request(`/shows/${encodeURIComponent(id)}`, signal)
}
