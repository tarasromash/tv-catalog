import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import SearchForm from './components/SearchForm.jsx'
import ShowList from './components/ShowList.jsx'
import { shows } from './data.js'
import { loadFavorites, saveFavorites } from './favoritesStorage.js'

export default function App() {
  const [favorites, setFavorites] = useState(loadFavorites)
  const [query, setQuery] = useState('')

  useEffect(() => {
    saveFavorites(favorites)
  }, [favorites])

  function handleToggleFavorite(show) {
    setFavorites((current) =>
      current.some((favorite) => favorite.id === show.id)
        ? current.filter((favorite) => favorite.id !== show.id)
        : [...current, show],
    )
  }

  const visibleShows = shows.filter((show) =>
    show.name.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <>
      <Header favoritesCount={favorites.length} />
      <main className="main">
        <h1>Серіали</h1>
        <SearchForm initialQuery="" onSearch={setQuery} />
        {visibleShows.length > 0 ? (
          <ShowList
            shows={visibleShows}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        ) : (
          <p>Нічого не знайдено.</p>
        )}
      </main>
    </>
  )
}
