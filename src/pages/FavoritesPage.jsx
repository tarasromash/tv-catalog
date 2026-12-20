import { Link } from 'react-router'
import ShowList from '../components/ShowList.jsx'

export default function FavoritesPage({ favorites, onToggleFavorite }) {
  return (
    <>
      <title>Обране — Каталог серіалів</title>
      <h1>Обране</h1>
      {favorites.length > 0 ? (
        <ShowList
          shows={favorites}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      ) : (
        <p className="message">
          Тут поки порожньо. <Link to="/">Знайдіть серіал</Link> і натисніть ♡.
        </p>
      )}
    </>
  )
}
