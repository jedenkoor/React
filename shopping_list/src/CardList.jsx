import './CardList.css'

import { useList } from './useList'
import { Card } from './Card'

export const CardList = () => {
    const { list, addItem, checkItem, setItemName, deleteItem } = useList()

    function handleClick() {
        addItem({
            id: Date.now(),
            name: '',
            done: false
        })
    }

    return (
        <div className="card-list">
            <h1>Список покупок</h1>

            {list.length ? (
                <ul>
                    {list.map((item) => (
                        <Card
                            key={item.id}
                            item={item}
                            checkItem={checkItem}
                            setItemName={setItemName}
                            deleteItem={deleteItem}
                        />
                    ))}
                </ul>
            ) : (
                <p>Список пуст</p>
            )}
            
            <button onClick={handleClick}>Новый элемент</button>
        </div>
    )
}