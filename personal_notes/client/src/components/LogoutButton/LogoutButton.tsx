import { useMutation } from '@tanstack/react-query'
import { logout } from '../../api/User.ts'
import { queryClient } from '../../api/queryClient.ts'

import { Button } from "../Button";

import "./LogoutButton.css";

export const LogoutButton = () => {
  const logoutMutation = useMutation({
    mutationFn: () => logout(),
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['users', 'me'] })
    }
  })

  const handleClick = () => {
    logoutMutation.mutate();
  };

  return (
    <div className="logout-button">
      <Button kind="secondary" isDisabled={logoutMutation.isPending} isLoading={logoutMutation.isPending} onClick={handleClick} >Выйти</Button>
    </div>
  );
};
