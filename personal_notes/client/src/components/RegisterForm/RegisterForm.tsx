import { useMutation } from '@tanstack/react-query'
import { z } from 'zod'
import { useForm, SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { queryClient } from '../../api/queryClient.ts'
import { registerUser } from '../../api/User.ts'

import { Button } from "../Button";
import { FormField } from "../FormField";

import "./RegisterForm.css";

const RegisterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Поле обязательно для заполнения')
    .pipe(z.email({ message: 'Введите корректный Email' })),
  username: z
    .string()
    .min(1, 'Поле обязательно для заполнения')
    .min(5, 'Введите не менее пяти символов'),
  password: z
    .string()
    .min(1, 'Поле обязательно для заполнения')
    .min(8, 'Введите не менее восьми символов'),
})

type RegisterForm = z.infer<typeof RegisterSchema>;

export const RegisterForm = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<RegisterForm>({
    resolver: zodResolver(RegisterSchema),
    mode: "onSubmit",
  })

  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['users', 'me'] })
    },
    onError() {
      reset()
    }
  })

  const onSubmit: SubmitHandler<RegisterForm> = (data) => registerMutation.mutate(data)

  return (
    <form className="register-form" onSubmit={handleSubmit(onSubmit)}>
      <FormField label="Имя" errorMessage={errors.username?.message} >
        <input {...register('username')} />
      </FormField>
      <FormField label="Email" errorMessage={errors.email?.message} >
        <input {...register('email')} />
      </FormField>
      <FormField label="Пароль" errorMessage={errors.password?.message} >
        <input type="password" {...register('password')} />
      </FormField>

      {registerMutation.error && <span style={{ color: 'red' }}>{registerMutation.error.message}</span>}

      <Button isDisabled={registerMutation.isPending} isLoading={registerMutation.isPending}>Зарегистрироваться</Button>
    </form>
  );
};
