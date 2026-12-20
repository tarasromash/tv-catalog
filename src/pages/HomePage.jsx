import { useSearchParams } from 'react-router'
import SearchForm from '../components/SearchForm.jsx'
import ShowResults from '../components/ShowResults.jsx'

export default function HomePage({ favorites, onToggleFavorite }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''

  function handleSearch(text) {
    setSearchParams(text ? { q: text } : {})
  }

  // key={query}: для нового запиту React створює компонент наново, тож
  // стан починається із завантаження, а поле форми збігається з адресою
  return (
    <>
      <title>Каталог серіалів</title>
      <h1>{query ? `Результати: ${query}` : 'Серіали з найвищим рейтингом'}</h1>
      <SearchForm
        key={`form-${query}`}
        initialQuery={query}
        onSearch={handleSearch}
      />
      <ShowResults
        key={`results-${query}`}
        query={query}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
    </>
  )
}
