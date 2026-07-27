import { useState, useEffect, useMemo } from 'react';

const sortOptions = [
  { label: 'по ID (по возрастанию)', value: 'id.asc' },
  { label: 'по общей стоимости (по возрастанию)', value: 'total.asc' },
  { label: 'по количеству товаров (по возрастанию)', value: 'totalProducts.asc' }
]

function App() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [isExpansive, setIsExpansive] = useState(false)
  const [sort, setSort] = useState('id.asc')

  const [checkedOrders, setCheckedOrders] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('checkedOrders')) ?? [])
    } catch (e) {
      return new Set()
    }
  })
  const [openedOrders, setOpenedOrders] = useState(new Set())

  useEffect(() => {
    setLoading(true)
    const controller = new AbortController()

    fetch('https://dummyjson.com/carts', {
      signal: controller.signal
    })
      .then((response) => {
        if (!response.ok) throw new Error('Ошибка запроса')
        return response.json()
      })
      .then(data => setOrders(data.carts))
      .catch((error) => {
        if (error.name !== 'AbortError') setError(error.message)
      })
      .finally(() => setLoading(false))

    return () => {
      controller.abort()
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('checkedOrders', JSON.stringify([...checkedOrders]))
  }, [checkedOrders])

  const filteredOrders = useMemo(() => {
    return orders
      .filter((order) => {
        const trimmed = search.trim()

        const matchedId = !trimmed || order.id === Number(trimmed)
        const matchedPrice = !isExpansive || order.total > 1000

        return matchedId && matchedPrice
      })
      .toSorted((a, b) => {
        switch (sort) {
          case 'total.asc':
            return a.total - b.total
          case 'totalProducts.asc':
            return a.totalProducts - b.totalProducts
          default:
            return a.id - b.id
        }
      })
  }, [orders, search, isExpansive, sort])

  const toggleCheckedOrders = (id) => {
    setCheckedOrders((prevSet) => {
      const newSet = new Set(prevSet)
      newSet.has(id)
        ? newSet.delete(id)
        : newSet.add(id)
      return newSet
    })
  }

  const toggleOpenedOrders = (id) => {
    setOpenedOrders((prevSet) => {
      const newSet = new Set(prevSet)
      newSet.has(id)
        ? newSet.delete(id)
        : newSet.add(id)
      return newSet
    })
  }

  const deleteCheckedOrders = () => {
    setOrders((prev) => {
      return prev.filter(order =>!checkedOrders.has(order.id))
    })

    setOpenedOrders((prev) => {
      const newSet = new Set(prev)
      checkedOrders.forEach(item => newSet.delete(item.id))
      return newSet
    })

    setCheckedOrders(new Set())
  }

  return (
    <>
      <h1>История заказов</h1>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <label style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder="Введите ID заказа" />
      </label>

      <label style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
        <input checked={isExpansive} onChange={(e) => setIsExpansive(e.target.checked)} type="checkbox" />
        Только заказы дороже 1000$
      </label>

      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>

      {checkedOrders.size > 0 && <p><button onClick={deleteCheckedOrders}>Удалить выбранные</button></p>}

      {!loading && filteredOrders.length > 0 &&
        <ul style={{ padding: 0, listStyle: 'none', display: 'grid', gap: 10 }}>
          {filteredOrders.map((order) => (
            <li key={order.id} style={{ padding: '0 10px 10px 10px', border: '1px solid black' }}>
              <p>
                <input checked={checkedOrders.has(order.id)} onChange={() => toggleCheckedOrders(order.id)} type="checkbox" />
                ID - {order.id},
                Общее количество товаров - {order.totalProducts},
                Итоговая стоимость - {order.total}
              </p>
              <button onClick={() => toggleOpenedOrders(order.id)}>
                {openedOrders.has(order.id) ? 'Скрыть' : 'Показать'}
              </button>
              {openedOrders.has(order.id) &&
                <ul style={{ marginTop: 10, padding: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                  {order.products.map((product, index) => (
                    <li key={`${order.id}-${product.id}-${index}`} style={{ padding: 10, border: '1px solid black' }}>
                      <p>{product.title}</p>
                      <p>Количество - {product.quantity}</p>
                      <p>Цена ща штуку - {product.price}</p>
                      <p>Итоговая стоимость позиции - {product.total}</p>
                    </li>
                  ))}
                </ul>
              }
            </li>
          ))}
        </ul>
      }
      {!loading && filteredOrders.length === 0 && <p>Ничего не найдено</p>}
    </>
  );
}

export default App;