import { FormField } from "../FormField";
import { Button } from "../Button";

import "./NoteForm.css";
import { z } from 'zod'
import { SubmitHandler, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { queryClient } from '../../api/queryClient.ts'
import { createNote } from '../../api/Note.ts'

const NoteSchema = z.object({
  title: z
    .string()
    .min(1, 'Поле обязательно для заполнения')
    .min(5, 'Введите не менее пяти символов'),
  text: z
    .string()
    .min(1, 'Поле обязательно для заполнения')
    .min(10, 'Введите не менее 10 символов')
    .max(300, 'Введите не более 300 символов'),
})

type NoteForm = z.infer<typeof NoteSchema>;

export const NoteForm = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<NoteForm>({
    resolver: zodResolver(NoteSchema),
    mode: "onSubmit",
  })

  const noteMutation = useMutation({
    mutationFn: createNote,
    onSuccess() {
      reset()
      queryClient.invalidateQueries({ queryKey: ['notes'] })
    }
  })

  const onSubmit: SubmitHandler<NoteForm> = (data) => noteMutation.mutate(data)

  return (
    <form className="note-form" onSubmit={handleSubmit(onSubmit)}>
      <FormField label="Заголовок" errorMessage={errors.title?.message} >
        <input type="text" {...register('title')} />
      </FormField>
      <FormField label="Текст" errorMessage={errors.text?.message} >
        <textarea {...register('text')}  />
      </FormField>

      {noteMutation.error && <span style={{ color: 'red' }}>{noteMutation.error.message}</span>}

      <Button isDisabled={noteMutation.isPending} isLoading={noteMutation.isPending}>Сохранить</Button>
    </form>
  );
};
