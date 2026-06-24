import './content.css'

import { Search } from '../Search/Search.tsx'
import { Card } from '../Card/Card.tsx'

import { TRestaurant } from '../../types/TRestaurant.ts'

interface TProps {
  restaurants: TRestaurant[]
  search: string
  isLoading: boolean
  isError: boolean
  isUpdating: boolean
  onSearchChange: (newSearch: string) => void
  onRetry: () => void
  onRateChange: (id: string, raiting: number) => void
}


export const Content = ({ restaurants, search, isLoading, isError, isUpdating, onSearchChange, onRetry, onRateChange }: TProps) => {
  if (isLoading) {
    return <main className="wrapper">
      <p>Пожалуйста, подождите</p>
      <p>Список ресторанов скоро появится здесь</p>
    </main>
  }

  if (isError) {
    return <main className="wrapper">
      <p>Произошла ошибка</p>
      <button onClick={() => onRetry()}>Повторить загрузку</button>
    </main>
  }

  return (
    <main>
      <Search search={search} onSearchChange={onSearchChange}/>
      {!restaurants.length
        ? <p className="empty">Рестораны не найдены</p>
        : <ul className="list">
          {restaurants.map((item) => (
            <Card
              key={item.id}
              {...item}
              disabled={isUpdating}
              onRateChange={onRateChange}
            />
          ))}
        </ul>
      }
    </main>
  )
}
