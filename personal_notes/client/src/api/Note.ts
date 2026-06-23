import { z } from 'zod';
import { validateResponse } from './validateResponse';

export const NoteSchema = z.object({
  id: z.string(),
  title: z.string(),
  text: z.string(),
  userId: z.string(),
  createdAt: z.number(),
});

export type Note = z.infer<typeof NoteSchema>;

export const NotesList = z.array(NoteSchema);

export type NoteList = z.infer<typeof NotesList>;

export const FetchNotesListSchema = z.object({
  list: NotesList,
  pageCount: z.number(),
});

export type FetchNotesList = z.infer<typeof FetchNotesListSchema>;

export function fetchNotesList(page: number, pageSize: number): Promise<FetchNotesList> {
  return fetch(`/api/notes?page=${page}&pageSize=${pageSize}`)
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => FetchNotesListSchema.parse(data));
}

export function createNote(data: { title: string, text: string }): Promise<void> {
  return fetch('/api/notes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })
    .then(validateResponse)
    .then(() => undefined)
}