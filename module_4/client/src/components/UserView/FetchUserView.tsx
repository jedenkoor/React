import { useQuery } from "@tanstack/react-query";
import { FC } from "react";
import { fetchUser } from "../../api/User";
import { Loader } from '../Loader';
import { UserView } from './UserView';

export interface FetchUserViewProps {
  userId: string;
}

export const FetchUserView: FC<FetchUserViewProps> = ({ userId }) => {
  const userQuery = useQuery({
    queryFn: () => fetchUser(userId),
    queryKey: ['users', userId],
    retry: false
  })

  switch (userQuery.status) {
    case 'pending':
      return <Loader />

    case 'success':
      return <UserView user={userQuery.data} />;

    case 'error':
      return (
        <div>
          <p>Произошла ошибка: {String(userQuery.error)}</p>
          <button onClick={() => userQuery.refetch()}>Повторить запрос</button>
        </div>
      );
  }
}
