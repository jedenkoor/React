import { useState, useEffect, useMemo } from 'react';

const LIMIT = 10

const sortOptions = [
  { label: 'По ID (по возрастанию)', value: 'id.asc' },
  { label: 'По названию (A → Z)', value: 'title.asc' },
  { label: 'По цене (по возрастанию)', value: 'price.asc' },
  { label: 'По цене (по убыванию)', value: 'price.desc' }
]

const isFavOptions = [
  { label: 'Показать все товары', value: 'all' },
  { label: 'Показать только избранные', value: 'fav' }
]

function App() {
  const [products, setProducts] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')
  const [isCheep, setIsCheep] = useState(false)
  const [sort, setSort] = useState('id.asc')
  const [isFav, setIsFav] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)

  const [fav, setFav] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('favourites')) ?? []
    } catch (e) {
      return []
    }
  })

  useEffect(() => {
    setLoading(true)

    const controller = new AbortController()

    fetch('https://dummyjson.com/products', {
      signal: controller.signal
    })
      .then((response) => {
        if (!response.ok) throw new Error('Ошибка запроса')
        return response.json()
      })
      .then(data => setProducts(data.products))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setError(error.message)
        }
      })
      .finally(() => setLoading(false))

    return () => {
      controller.abort()
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('favourites', JSON.stringify(fav))
  }, [fav])

  useEffect(() => {
    setCurrentPage(1)
  }, [search, isCheep, sort, isFav])

  const favSet = useMemo(() => {
    return new Set(fav)
  }, [fav])

  const filteredProducts = useMemo(() => {
    const trimmed = search.trim().toLowerCase()

    return products
      .filter((product) => {
        const matchedName = !trimmed || product.title.toLowerCase().includes(trimmed)
        const matchedPrice = !isCheep || product.price < 100
        const matchedFav = isFav === 'all' || favSet.has(product.id)
        return matchedName && matchedPrice && matchedFav
      })
      .toSorted((a, b) => {
        switch(sort) {
          case 'title.asc':
            return a.title.localeCompare(b.title)
          case 'price.asc':
            return a.price - b.price
          case 'price.desc':
            return b.price - a.price
          default:
            return a.id - b.id
        }
      })
  }, [products, search, isCheep, sort, isFav, favSet])

  const offset = LIMIT * (currentPage - 1)

  const pages = Math.ceil(filteredProducts.length / LIMIT)

  const currentPageProducts = filteredProducts.slice(offset, offset + LIMIT)

  const toggleFav = (id) => {
    setFav((prev) => {
      return prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    })
  }

  return (
    <div>
      <h1>Каталог товаров</h1>
      {error && <p>{error}</p>}
      {loading && <p>Loading...</p>}

      <label style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
        <input value={search} onChange={(event) => setSearch(event.target.value)} type="text" placeholder="Поиск по названию товара" />
      </label>
      <label style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
        <input checked={isCheep} onChange={(event) => setIsCheep(event.target.checked)} type="checkbox" />
        Только товары дешевле 100$
      </label>
      <p>
        {isFavOptions.map((option) => (
          <label key={option.value}>
            <input checked={isFav === option.value} onChange={(event) => setIsFav(event.target.value)} value={option.value} type="radio" name="isFav"/>
            {option.label}
          </label>
        ))}
      </p>
      <label style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
        <select value={sort} onChange={(event) => setSort(event.target.value)}>
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>

      {!loading && currentPageProducts.length > 0 &&
        <ul style={{ padding: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {currentPageProducts.map((product) => (
            <li key={product.id} style={{ padding: 10, border: '1px solid black' }}>
              <p>{product.title}</p>
              <p>Category - {product.category}</p>
              <p>Price - {product.price}</p>
              <p>Rating - {product.rating}</p>
              <button onClick={() => toggleFav(product.id)}>{favSet.has(product.id) ? 'Удалить из избранного' : 'Добавить в избранное'}</button>
            </li>
          ))}
        </ul>
      }

      {pages > 1 &&
        <div>
          <button onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1}>Предыдущая</button>
          {currentPage}
          <button onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === pages}>Следующая</button>
        </div>
      }

      {filteredProducts.length === 0 && <p>Ничего не найдено</p>}
    </div>
  );
}

export default App;