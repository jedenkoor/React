import { useRef } from 'react'

export const FocusableInput = () => {
    const ref = useRef()

    const handleFocus = () => {
        ref.current.focus()
    }

    return (
        <div>
            <input ref={ref} type="text" />
            <button onClick={handleFocus}>Фокус</button>
        </div>
    )
}