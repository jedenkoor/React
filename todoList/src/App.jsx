import {useState, useEffect, useMemo} from 'react'

function getPeople(search, options = {}, page = 1) {
  return fetch(`https://swapi.py4e.com/api/people/?search=${search}&page=${page}`, options)
    .then(res => res.json())
    .then(data => data);
}

function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

function useSearch() {
  const [search, setSearch] = useState('')
  const [result, setResult] = useState([])
  const [loading, setLoading] = useState(false)

  const debouncedFetch = useMemo(() => {
    return debounce((searchValue, controller) => {
      setLoading(true)
      getPeople(searchValue, { signal: controller.signal })
        .then(data => setResult(data.results || []))
        .catch((error) => {
          if (error.name !== 'AbortError') console.log(error)
        })
        .finally(() => setLoading(false))
    }, 300)
  },[]
  )

  useEffect(() => {
    const trimmed = search.trim()
    if (!trimmed) {
      return
    }

    const controller = new AbortController()

    debouncedFetch(trimmed, controller)

    return () => {
      controller.abort()
    }
  }, [search, debouncedFetch])

  function handleInput(e) {
    const value = e.target.value

    setSearch(value)

    if (!value.trim()) setResult([]);
  }

  return {
    search,
    result,
    loading,
    handleInput
  }
}

function App() {
  const { search, result, loading, handleInput } = useSearch()

  return (
    <>
      <input type="text" value={search} onChange={handleInput} />
      {loading && <p>Loading...</p>}
      {!loading && result.length > 0 &&
        <ul>
          {result.map((item) => (
            <li key={item.url}>{item.name}</li>
          ))}
        </ul>
      }
    </>
  )
}

export default App
