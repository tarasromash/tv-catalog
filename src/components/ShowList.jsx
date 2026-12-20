import ShowCard from './ShowCard.jsx'

export default function ShowList({ shows, favorites, onToggleFavorite }) {
  return (
    <ul className="show-list">
      {shows.map((show) => (
        <ShowCard
          key={show.id}
          show={show}
          isFavorite={favorites.some((favorite) => favorite.id === show.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </ul>
  )
}
