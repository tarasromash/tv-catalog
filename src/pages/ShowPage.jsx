import { Link, useParams } from 'react-router'
import ShowDetails from '../components/ShowDetails.jsx'

export default function ShowPage({ favorites, onToggleFavorite }) {
  const { id } = useParams()

  return (
    <>
      <Link to="/">← До каталогу</Link>
      <ShowDetails
        key={id}
        id={id}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
    </>
  )
}
