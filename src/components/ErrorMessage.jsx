export default function ErrorMessage({ onRetry }) {
  return (
    <div className="message" role="alert">
      <p>Не вдалося завантажити дані. Перевірте з&apos;єднання з мережею.</p>
      <button type="button" onClick={onRetry}>
        Спробувати ще раз
      </button>
    </div>
  )
}
