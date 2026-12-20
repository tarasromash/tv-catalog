import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <div className="message">
      <title>Сторінку не знайдено — Каталог серіалів</title>
      <h1>404: сторінку не знайдено</h1>
      <Link to="/">На головну</Link>
    </div>
  )
}
