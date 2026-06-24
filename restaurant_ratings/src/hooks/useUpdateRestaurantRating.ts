import { useMutation } from '@tanstack/react-query';
import { updateRestaurantRating } from '../api/api.ts'
import { queryClient } from '../api/queryClient.ts'
import { TRestaurant } from '../types/TRestaurant.ts'


export const useUpdateRestaurantRating = () => {
  const { mutate, isPending } = useMutation({
    mutationFn: updateRestaurantRating,
    onMutate: async ({ id, raiting }) => {
      await queryClient.cancelQueries({ queryKey: ['restaurants'] });
      const prev = queryClient.getQueryData<TRestaurant[]>(['restaurants']);
      queryClient.setQueryData(['restaurants'], (old = []) =>
        old.map((r: TRestaurant) => (r.id === id ? { ...r, raiting } : r))
      );
      return { prev };
    },
    onError: (_, __, ctx) => queryClient.setQueryData(['restaurants'], ctx?.prev),
  });

  return {
    mutate,
    isPending
  }
}