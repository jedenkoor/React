import "./NotesListView.css";

import { Loader } from '../Loader'
import { NoteView } from "../NoteView";
import { PageSelector } from '../PageSelector'

import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { fetchNotesList, Note } from '../../api/Note.ts'

export const NotesListView = () => {
  const [page, setPage] = useState(0)
  const pageSize = 2;

  const notesListQuery = useQuery({
    queryFn: () => fetchNotesList(page, pageSize),
    queryKey: ['notes', page],
    placeholderData: keepPreviousData,
  })

  switch (notesListQuery.status) {
    case 'pending':
      return (
        <div className="wrapper">
          <Loader />
        </div>
      )

    case 'success': {
      let render = <></>
      if (!notesListQuery.data.list.length) {
        render = <div className="note-list-view" style={{ textAlign: 'center' }}>Еще не создано ни одной заметки</div>
      } else {
        render = <div style={{ width: '100%' }}>
          <ul className="note-list-view">
            {notesListQuery.data.list.map((note: Note) => (
              <li key={note.id}>
                <NoteView note={note} />
              </li>
            ))}
          </ul>
          { notesListQuery.data.pageCount > 1 &&
            <PageSelector
              currentPage={page + 1}
              onPrevClick={() => setPage((old) => old - 1)}
              onNextClick={() => setPage((old) => old + 1)}
              canSelectPrev={page > 0 }
              canSelectNext={page + 1 < notesListQuery.data.pageCount}
            />
          }
        </div>
      }
      return render
    }
    case 'error':
      return (
        <div>
          <p>Произошла ошибка: {notesListQuery.error.message}</p>
          <button onClick={() => notesListQuery.refetch()}>Повторить запрос</button>
        </div>
      );
  }
};
