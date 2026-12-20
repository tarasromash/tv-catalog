import { Link, NavLink } from 'react-router'

export default function Header({ favoritesCount }) {
  return (
    <header className="header">
      <Link className="logo" to="/">
        Каталог серіалів
      </Link>
      <nav aria-label="Головне меню">
        <NavLink to="/" end>
          Пошук
        </NavLink>
        <NavLink to="/favorites">Обране ({favoritesCount})</NavLink>
      </nav>
    </header>
  )
}
