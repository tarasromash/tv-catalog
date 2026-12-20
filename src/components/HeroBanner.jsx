import { Link } from 'react-router'
import { htmlToText } from '../htmlToText.js'
import FavoriteButton from './FavoriteButton.jsx'

export default function HeroBanner({ show, isFavorite, onToggleFavorite }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      {show.image && (
        <>
          <img className="backdrop" src={show.image.medium} alt="" />
          <img className="hero-poster" src={show.image.original} alt="" />
        </>
      )}
      <div className="hero-text">
        <p className="hero-label">№ 1 за рейтингом</p>
        <h2 id="hero-title">{show.name}</h2>
        <p className="meta">
          <span className="rating">★ {show.rating.average ?? '—'}</span>
          <span>{show.premiered?.slice(0, 4)}</span>
          <span>{show.genres.join(', ')}</span>
        </p>
        <p className="hero-summary">{htmlToText(show.summary)}</p>
        <div className="hero-actions">
          <Link className="button" to={`/shows/${show.id}`}>
            Детальніше
          </Link>
          <FavoriteButton
            name={show.name}
            isFavorite={isFavorite}
            onToggle={() => onToggleFavorite(show)}
          />
        </div>
      </div>
    </section>
  )
}
