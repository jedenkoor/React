import { Button } from '../Button';
import { useMutation } from '@tanstack/react-query'
import { logout } from '../../api/User.ts'
import { queryClient } from '../../api/queryClient.ts'

export const LogoutButton = () => {
  const logoutMutation = useMutation({
    mutationFn: () => logout(),
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['users', 'me'] })
    }
  }, queryClient)

  const handleClick = () => {
    logoutMutation.mutate();
  };

  return (
    <Button title="Выйти" type="button" variant="secondary" size="small" isLoading={logoutMutation.isPending} onClick={handleClick} />
  );
};
