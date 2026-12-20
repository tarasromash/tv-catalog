import { useEffect, useState } from 'react'
import { getShow } from '../api/tvmaze.js'
import { htmlToText } from '../htmlToText.js'
import ErrorMessage from './ErrorMessage.jsx'
import FavoriteButton from './FavoriteButton.jsx'
import Loading from './Loading.jsx'

export default function ShowDetails({ id, favorites, onToggleFavorite }) {
  const [show, setShow] = useState(null)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const data = await getShow(id, controller.signal)
        if (!controller.signal.aborted) setShow(data)
      } catch (err) {
        if (!controller.signal.aborted) setError(err)
      }
    }

    load()
    return () => controller.abort()
  }, [id, attempt])

  function handleRetry() {
    setError(null)
    setAttempt(attempt + 1)
  }

  if (error?.status === 404) {
    return (
      <div className="message" role="status">
        <title>Серіал не знайдено — Каталог серіалів</title>
        <h1>Серіалу з таким номером немає</h1>
      </div>
    )
  }
  if (error) return <ErrorMessage onRetry={handleRetry} />
  if (show === null) return <Loading />

  return (
    <article className="show-details">
      {show.image && (
        <img className="backdrop" src={show.image.medium} alt="" />
      )}
      <title>{`${show.name} — Каталог серіалів`}</title>
      {show.image ? (
        <img
          className="details-poster"
          src={show.image.original}
          alt={`Постер «${show.name}»`}
        />
      ) : (
        <div className="no-image">Немає постера</div>
      )}
      <div>
        <div className="show-details-title">
          <h1>{show.name}</h1>
          <FavoriteButton
            name={show.name}
            isFavorite={favorites.some((favorite) => favorite.id === show.id)}
            onToggle={() => onToggleFavorite(show)}
          />
        </div>
        <dl>
          <dt>Рейтинг</dt>
          <dd>{show.rating.average ?? 'немає'}</dd>
          <dt>Жанри</dt>
          <dd>{show.genres.join(', ') || 'не вказано'}</dd>
          <dt>Прем&apos;єра</dt>
          <dd>{show.premiered ?? 'невідомо'}</dd>
          <dt>Мова</dt>
          <dd>{show.language ?? 'невідомо'}</dd>
        </dl>
        <p>{htmlToText(show.summary) || 'Опису немає.'}</p>
        <a href={show.url}>Сторінка на TVmaze</a>
      </div>
    </article>
  )
}
