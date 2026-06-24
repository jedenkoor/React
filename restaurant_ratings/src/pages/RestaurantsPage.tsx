import { useRestaurantsList } from '../hooks/useRestaurantsList.ts'
import { useUpdateRestaurantRating } from '../hooks/useUpdateRestaurantRating.ts'

import { Content } from '../ui/Content/Content.tsx'

export const RestaurantsPage = () => {
  const list = useRestaurantsList();
  const { mutate, isPending } = useUpdateRestaurantRating();
  return (
    <Content
      restaurants={list.filteredItems}
      search={list.search}
      onSearchChange={list.onSearchChange}
      isLoading={list.isLoading}
      isError={list.isError}
      onRetry={list.refetch}
      isUpdating={isPending}
      onRateChange={(id, raiting) => mutate({ id, raiting })}
    />
  );
};