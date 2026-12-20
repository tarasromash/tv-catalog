export default function Header({ favoritesCount }) {
  return (
    <header className="header">
      <span className="logo">Каталог серіалів</span>
      <span>Обране ({favoritesCount})</span>
    </header>
  )
}
