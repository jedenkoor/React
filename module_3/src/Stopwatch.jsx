import { useState, useEffect } from 'react'

export const Stopwatch = () => {
    const seconds = useStopwatch()

    return (
        <div>Прошло {seconds} секунд</div>
    )
}

function useStopwatch() {
    const [seconds, setSeconds] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            console.count('tick')
            setSeconds((seconds) => seconds + 1)
        }, 1000)

        return () => {
            clearInterval(interval)
        }
    }, [])

    return seconds
}