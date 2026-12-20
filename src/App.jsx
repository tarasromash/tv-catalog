import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router'
import Header from './components/Header.jsx'
import { loadFavorites, saveFavorites } from './favoritesStorage.js'
import FavoritesPage from './pages/FavoritesPage.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ShowPage from './pages/ShowPage.jsx'

export default function App() {
  const [favorites, setFavorites] = useState(loadFavorites)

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

  const favoriteProps = { favorites, onToggleFavorite: handleToggleFavorite }

  return (
    <>
      <Header favoritesCount={favorites.length} />
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage {...favoriteProps} />} />
          <Route path="/shows/:id" element={<ShowPage {...favoriteProps} />} />
          <Route
            path="/favorites"
            element={<FavoritesPage {...favoriteProps} />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}
