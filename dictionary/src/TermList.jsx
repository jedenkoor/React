import { TermCard } from './TermCard'
import './TermList.css'

export const TermList = ({ terms, onDelete }) => {
  return (
    <ul className="term-list">
      {terms.map((term) => (
        <li className="term-list__item" key={term.id}>
          <TermCard
            id={term.id}
            title={term.title}
            description={term.description} 
            onDelete={onDelete} 
          />
        </li>
      ))}
    </ul>
  )
}