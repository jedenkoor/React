import { useState, useEffect, useMemo } from 'react';

const sortOptions = [
  { label: 'по ID (по возрастанию)', value: 'id.asc' },
  { label: 'по заголовку (A → Z)', value: 'title.asc' },
]

function App() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('')
  const [toDeleted, setToDeleted] = useState(new Map())
  const [deletedIds, setDeletedIds] = useState(new Set())

  useEffect(() => {
    setLoading(true)
    const controller = new AbortController()

    fetch('https://dummyjson.com/posts?limit=15', {
      signal: controller.signal
    })
      .then((response) => {
        if (!response.ok) throw new Error('Ошибка запроса')
        return response.json()
      })
      .then(data => setPosts(data.posts))
      .catch((error) => {
        if (error.name !== 'AbortError') setError(error.message)
      })
      .finally(() => setLoading(false))

    return () => {
      controller.abort()
    }
  }, [])

  const filteredPosts = useMemo(() => {
    return posts
      .filter((post) => {
        return post.title.toLowerCase().includes(search.trim().toLowerCase()) && !deletedIds.has(post.id)
      })
      .toSorted((a, b) => {
        if (sort === 'title.asc') return a.title.localeCompare(b.title)
        return a.id - b.id
      })
  }, [posts, search, sort, deletedIds])

  const togglePost = (id) => {
    setToDeleted((prevMap) => {
      const newMap = new Map(prevMap)

      if (newMap.has(id)) {
        clearTimeout(newMap.get(id).timerId)
        clearInterval(newMap.get(id).intervalId)
        newMap.delete(id)
      } else {
        let count = 5
        const intervalId = setInterval(() => {
          count > 1 ? count-- : 1
          setToDeleted((prev) => {
            const next = new Map(prev)
            next.set(id, { timerId, intervalId, rest: count })
            return next
          })
        }, 1000)
        const timerId = setTimeout(() => {
          clearInterval(newMap.get(id).intervalId)
          togglePost(id)
          setDeletedIds(prev => new Set([...prev, id]))
        }, 5000)
        newMap.set(id, { timerId, intervalId, rest: 5 })
      }

      return newMap
    })
  }

  const restorePosts = () => {
    setDeletedIds(new Set())
  }

  return (
    <>
      <h1>Менеджер уведомлений с автоудалением</h1>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading &&
        <>
          <label style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
            <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder="Введите заголовок..." />
          </label>

          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>

          {deletedIds.size > 0 &&
            <label style={{ display: 'flex', alignItems: 'center', marginTop: 10 }}>
              <button onClick={restorePosts}>Восстановить все</button>
            </label>
          }
        </>
      }

      {!loading && filteredPosts.length > 0 &&
        <>
          <p>Всего уведомлений - {posts.length - deletedIds.size}</p>
          <p>Отображается после фильтрации - {filteredPosts.length}</p>
          <p>Ожидают удаления (таймер запущен) - {toDeleted.size}</p>
          <ul style={{ padding: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {filteredPosts.map((post) => (
              <li key={post.id} style={{ padding: 10, border: '1px solid black' }}>
                <p>{post.title}</p>
                <p>{post.body}</p>
                <p>
                  {toDeleted.has(post.id) &&
                    <span>Уведомление будет удалено через {toDeleted.get(post.id).rest} сек.</span>
                  }
                  <button onClick={() => togglePost(post.id)}>{
                    toDeleted.has(post.id) ? 'Отменить' : 'Закрыть'}
                  </button>
                </p>
              </li>
            ))}
          </ul>
        </>
      }

      {!loading && search.trim() && filteredPosts.length === 0 && <p>Ничего не найдено</p>}
    </>
  )
}

export default App;