import { useQuery } from '@tanstack/react-query';
import { fetchPostList } from '../../api/Post';
import { Loader } from '../Loader';
import { PostListView } from './PostListView';


export const FetchPostListView = () => {
  const postListQuery = useQuery({
    queryFn: () => fetchPostList(),
    queryKey: ['posts'],
    retry: false
  })

  switch (postListQuery.status) {
    case 'pending':
      return <Loader />

    case 'success':
      return <PostListView postList={postListQuery.data.list} />;

    case 'error':
      return (
        <div>
          <p>Произошла ошибка: {String(postListQuery.error)}</p>
          <button onClick={() => postListQuery.refetch()}>Повторить запрос</button>
        </div>
      );
  }
}