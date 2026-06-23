import { useState } from 'react'

export const SearchableList = ({ list }) => {
    const [searchString, setSearchString] = useState('')

    const handleSearch = (event) => {
        setSearchString(event.target.value)
    }

    const filteredList = list.filter(({ title }) => title.toLowerCase().includes(searchString.toLowerCase()))

    return (
        <div>
            <label>
                <span>Поиск</span>
                <input type="text" value={searchString} onChange={handleSearch} />
            </label>

            <ul>
                {filteredList.map(({ id, title }) => <li key={id}>{title}</li>)}
            </ul>
        </div>
    )
}