import { TRestaurant } from '../types/TRestaurant.ts'

const API_URL = 'http://localhost:3000'

export const getRestaurants = async (): Promise<TRestaurant[]> => {
  const res = await fetch(`${API_URL}/restaurants`)
  if (!res.ok) throw new Error('Ошибка при получении списка ресторанов');
  return res.json();
}

interface UpdateRestaurantRaitingArgs {
  id: TRestaurant['id']
  raiting: TRestaurant['raiting']
}

export const updateRestaurantRating = async ({ id, raiting, }: UpdateRestaurantRaitingArgs): Promise<TRestaurant> => {
  const res = await fetch(`${API_URL}/restaurants/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ raiting }),
  })
  if (!res.ok) throw new Error('Ошибка при обновлении рейтинга');
  return res.json();
}
