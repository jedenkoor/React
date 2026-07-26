import { useState, useEffect, useMemo } from 'react';

function useUsers() {
  const [users, setUsers] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')

  const [fav, setFav] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('favorites')) ?? []
    } catch (e) {
      return []
    }
  })


  useEffect(() => {
    setLoading(true)
    const controller = new AbortController()

    fetch('https://jsonplaceholder.typicode.com/users', {
      signal: controller.signal
    })
      .then((response) => {
        if (!response.ok) throw new Error('Ошибка при запросе');
        return response.json()
      })
      .then(data => setUsers(data || []))
      .catch(error => {
        if (error.name !== 'AbortError') {
          setError(error.message);
        }
      })
      .finally(() => setLoading(false))

    return () => {
      controller.abort()
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(fav))
  }, [fav])

  const favSet = useMemo(() => {
    return new Set(fav)
  }, [fav])

  const filteredItems = useMemo(() => {
    const trimmed = search.trim().toLowerCase()
    if (!trimmed) return users
    return users.filter(item => item.name.toLowerCase().includes(trimmed))
  }, [users, search])

  const checkUser = (id) => favSet.has(id)

  const toggleFav = (id) => {
    setFav((prev) => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id)
      } else {
        return [...prev, id]
      }
    })

  }

  const handleInput = (e) => {
    setSearch(e.target.value)
  }

  return {
    error,
    loading,
    search,
    filteredItems,
    checkUser,
    toggleFav,
    handleInput
  }
}

function App() {
  const {
    error,
    loading,
    search,
    filteredItems,
    checkUser,
    toggleFav,
    handleInput
  } = useUsers()

  return (
    <div>
      <h1>Список пользователей с избранным</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading && <p>Loading...</p>}
      <input value={search} onChange={handleInput} type="text" placeholder="Поиск пользователя..." />
      {!loading && filteredItems.length > 0 &&
        <ul style={{ paddingLeft: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {filteredItems.map((user) => (
            <li key={user.id} style={{ border: '1px solid black', padding: 10 }}>
              <p>{user.name}</p>
              <p>{user.email}</p>
              <button onClick={() => toggleFav(user.id)}>{checkUser(user.id) ? 'Удалить из избранного' : 'Добавить в избранное'}</button>
            </li>
          ))}
        </ul>
      }
      {!loading && filteredItems.length === 0 && <p>Ничего не найдено</p>}
    </div>
  );
}

export default App;