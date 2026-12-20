import HeroBanner from './HeroBanner.jsx'
import ShowList from './ShowList.jsx'

const genreRows = [
  { genre: 'Drama', title: 'Драми' },
  { genre: 'Crime', title: 'Кримінал' },
  { genre: 'Science-Fiction', title: 'Фантастика' },
  { genre: 'Comedy', title: 'Комедії' },
]

// Вітрина головної сторінки: банер із першим серіалом і стрічки за жанрами.
// Стрічки обчислюються з shows під час рендеру, окремий стан не потрібен.
export default function Showcase({ shows, favorites, onToggleFavorite }) {
  const [topShow, ...otherShows] = shows
  const rows = [
    { title: 'Найвищий рейтинг', shows: otherShows.slice(0, 15) },
    ...genreRows.map(({ genre, title }) => ({
      title,
      shows: otherShows.filter((show) => show.genres.includes(genre)),
    })),
  ]

  return (
    <>
      <HeroBanner
        show={topShow}
        isFavorite={favorites.some((favorite) => favorite.id === topShow.id)}
        onToggleFavorite={onToggleFavorite}
      />
      {rows.map((row) => (
        <section key={row.title} className="show-row" aria-label={row.title}>
          <h2>{row.title}</h2>
          <ShowList
            shows={row.shows}
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
          />
        </section>
      ))}
    </>
  )
}
