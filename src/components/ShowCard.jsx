import { Link } from 'react-router'
import FavoriteButton from './FavoriteButton.jsx'

export default function ShowCard({ show, isFavorite, onToggleFavorite }) {
  return (
    <li className="show-card">
      <div className="poster">
        {show.image ? (
          <img
            src={show.image.medium}
            alt=""
            width="210"
            height="295"
            loading="lazy"
          />
        ) : (
          <div className="no-image">Немає постера</div>
        )}
        <span className="rating">★ {show.rating.average ?? '—'}</span>
        <FavoriteButton
          name={show.name}
          isFavorite={isFavorite}
          onToggle={() => onToggleFavorite(show)}
        />
      </div>
      <h3>
        <Link to={`/shows/${show.id}`}>{show.name}</Link>
      </h3>
      <p>{show.genres.join(', ') || 'Жанр не вказано'}</p>
    </li>
  )
}
