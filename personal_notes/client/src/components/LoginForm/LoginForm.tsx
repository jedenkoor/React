import { useMutation } from '@tanstack/react-query'
import { z } from 'zod'
import { useForm, SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { queryClient } from '../../api/queryClient.ts'
import { login } from '../../api/User.ts'

import { FormField } from "../FormField";
import { Button } from "../Button";

import "./LoginForm.css";

const LoginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Поле обязательно для заполнения')
    .min(5, 'Введите не менее пяти символов'),
  password: z
    .string()
    .min(1, 'Поле обязательно для заполнения')
    .min(8, 'Введите не менее восьми символов'),
})

type LoginForm = z.infer<typeof LoginSchema>;

export const LoginForm = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<LoginForm>({
    resolver: zodResolver(LoginSchema),
    mode: "onSubmit",
  })

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['users', 'me'] })
    },
    onError() {
      reset()
    }
  })

  const onSubmit: SubmitHandler<LoginForm> = (data) => loginMutation.mutate(data)

  return (
    <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
      <FormField label="Email" errorMessage={errors.email?.message} >
        <input {...register('email')} />
      </FormField>
      <FormField label="Пароль" errorMessage={errors.password?.message} >
        <input type="password" {...register('password')} />
      </FormField>

      {loginMutation.error && <span style={{ color: 'red' }}>{loginMutation.error.message}</span>}

      <Button isDisabled={loginMutation.isPending} isLoading={loginMutation.isPending}>Войти</Button>
    </form>
  );
};
