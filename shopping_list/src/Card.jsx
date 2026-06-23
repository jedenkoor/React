import './Card.css'

import { useRef } from 'react'

export const Card = ({ item, checkItem, setItemName, deleteItem }) => {

    const inputRef = useRef()

    function handleBlur() {
        const value = inputRef.current?.value.trim() ?? ''
        if (value) {
            setItemName(item.id, value)
        } else {
            deleteItem(item.id)
        }
    }

    return (
        <li>
            <label className={`card ${item.done ? '--done' : ''}`}>
                <input
                    className="card-checkbox"
                    type="checkbox"
                    checked={item.done}
                    onChange={() => checkItem(item.id)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            checkItem(item.id)
                        }
                    }}
                />
                {item.name ? (
                    <span>{item.name}</span>
                ) : (
                    <input 
                        autoFocus
                        className="card-input"
                        ref={inputRef}
                        type="text" 
                        name="name"
                        placeholder="Новый элемент" 
                        onBlur={handleBlur}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                handleBlur()
                            }
                        }}
                    />
                )}
            </label>
        </li>
    )
}