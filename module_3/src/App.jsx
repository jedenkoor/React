import { useState } from 'react'
import './App.css'
import { SearchableList } from './SearchableList'
import { Counter } from './Counter'
import { Form } from './Form'
import { FocusableInput } from './FocusableInput'
import { Stopwatch } from './Stopwatch'

const list = [
  { 
    id: 1,
    title: 'Пункт 1',
  },
  { 
    id: 2,
    title: 'Пункт 2',
  },
  { 
    id: 3,
    title: 'Пункт 3',
  },
]

function App() {
  return (
    <div>
      <SearchableList list={list} />
      <Counter />
      <Form />
      <FocusableInput />
      <Stopwatch />
    </div>
  )
}

export default App
