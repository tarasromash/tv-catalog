import { useState } from 'react'

export default function SearchForm({ initialQuery, onSearch }) {
  const [text, setText] = useState(initialQuery)

  function handleSubmit(e) {
    e.preventDefault()
    onSearch(text.trim())
  }

  return (
    <form className="search-form" role="search" onSubmit={handleSubmit}>
      <label htmlFor="search">Назва серіалу</label>
      <div className="search-row">
        <input
          id="search"
          type="search"
          placeholder="Наприклад, Sherlock"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Знайти</button>
      </div>
    </form>
  )
}
