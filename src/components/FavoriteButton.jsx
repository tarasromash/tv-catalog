export default function FavoriteButton({ name, isFavorite, onToggle }) {
  return (
    <button
      type="button"
      className="favorite-button"
      aria-label={`В обране: ${name}`}
      aria-pressed={isFavorite}
      onClick={onToggle}
    >
      {isFavorite ? '♥' : '♡'}
    </button>
  )
}
