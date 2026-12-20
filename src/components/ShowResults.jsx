import { useEffect, useState } from 'react'
import { getTopShows, searchShows } from '../api/tvmaze.js'
import ErrorMessage from './ErrorMessage.jsx'
import Loading from './Loading.jsx'
import Showcase from './Showcase.jsx'
import ShowList from './ShowList.jsx'

export default function ShowResults({ query, favorites, onToggleFavorite }) {
  const [shows, setShows] = useState(null)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const data = query
          ? await searchShows(query, controller.signal)
          : await getTopShows(controller.signal)
        if (!controller.signal.aborted) setShows(data)
      } catch (err) {
        if (!controller.signal.aborted) setError(err)
      }
    }

    load()
    return () => controller.abort()
  }, [query, attempt])

  function handleRetry() {
    setError(null)
    setAttempt(attempt + 1)
  }

  if (error) return <ErrorMessage onRetry={handleRetry} />
  if (shows === null) return <Loading />
  if (shows.length === 0) {
    return (
      <p className="message" role="status">
        За запитом «{query}» нічого не знайдено.
      </p>
    )
  }
  if (!query) {
    return (
      <Showcase
        shows={shows}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
    )
  }
  return (
    <ShowList
      shows={shows}
      favorites={favorites}
      onToggleFavorite={onToggleFavorite}
    />
  )
}
