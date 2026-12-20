import { Link } from 'react-router'
import FavoriteButton from './FavoriteButton.jsx'

export default function ShowCard({ show, isFavorite, onToggleFavorite }) {
  return (
    <li className="show-card">
      {show.image ? (
        <img src={show.image.medium} alt="" width="210" height="295" />
      ) : (
        <div className="no-image">Немає постера</div>
      )}
      <div className="show-card-body">
        <h2>
          <Link to={`/shows/${show.id}`}>{show.name}</Link>
        </h2>
        <p>{show.genres.join(', ') || 'Жанр не вказано'}</p>
        <div className="show-card-footer">
          <span>★ {show.rating.average ?? '—'}</span>
          <FavoriteButton
            name={show.name}
            isFavorite={isFavorite}
            onToggle={() => onToggleFavorite(show)}
          />
        </div>
      </div>
    </li>
  )
}
