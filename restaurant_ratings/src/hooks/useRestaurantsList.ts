import { useQuery } from '@tanstack/react-query';
import { getRestaurants } from '../api/api.ts'
import { useMemo, useState } from 'react'

import { TRestaurant } from '../types/TRestaurant.ts'

export const useRestaurantsList = () => {
  const { data = [], isError, isLoading, refetch } = useQuery({
    queryKey: ['restaurants'],
    queryFn: getRestaurants,
    retry: false
  });

  const [search, setSearch] = useState('')

  const filteredItems = useMemo(() => {

    return data.filter((item: TRestaurant) => item.name.toLowerCase().includes(search.toLowerCase()));
  }, [data, search]);

  const onSearchChange = (newSearch: string) => {
    setSearch(newSearch)
  }

  return {
    filteredItems,
    isError,
    isLoading,
    refetch,

    search,
    onSearchChange
  };
}
