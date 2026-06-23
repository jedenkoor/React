import { useState } from 'react'

export const Form = () => {
    const [user, setUser] = useState({
        firstName: 'Иван',
        lastName: 'Иванов',
    })

    const handleFirstNameChange = (event) => {
        setUser((user) => ({
            ...user,
            firstName: event.target.value
        }))
    }

    return (
        <form>
            <input
                type="text" 
                value={user.firstName} 
                onChange={handleFirstNameChange} 
            />
        </form>
    )
}