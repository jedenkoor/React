import './TermCard.css'

export const TermCard = ({ id, title, description, onDelete }) => {
  const handleDelete = () => {
    onDelete(id);
  }

  return (
    <div className="term-card">
      <h2 className="term-card__title">{title}</h2>
      {description && (
        <p className="term-card__description">{description}</p>
      )}
      <button
        type="button"
        className="term-card__button"
        onClick={handleDelete}
      >
        Удалить
      </button>
    </div>
  )
}