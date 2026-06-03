import {useEffect, useRef, useState} from "react";

export function useTimer(initialSeconds: number, onTimeUp: () => void) {
    const [seconds, setSeconds] = useState(initialSeconds)
    const [isActive, setIsActive] = useState(false)
    const [isTimeOut, setIsTimeOut] = useState(false)

    const onTimeUpRef = useRef(onTimeUp)

    useEffect(() => {
        onTimeUpRef.current = onTimeUp;
    }, [onTimeUp]);

    useEffect(() => {
        if (!isActive || seconds == 0) {
            if (seconds === 0 && onTimeUpRef.current) {
                onTimeUpRef.current()
                setIsActive(false)
                setIsTimeOut(true)
            }
            return
        }

        const intervalId = setInterval(() => {
            setSeconds((prev) => prev - 1)
        }, 1000)

        return () => clearInterval(intervalId)
    }, [isActive, seconds]);

    const startTimer = () => setIsActive(true)
    const pauseTimer = () => setIsActive(false)
    const restartTimer = () => {
        setSeconds(initialSeconds)
        setIsActive(true)
    }

    return {
        seconds,
        isTimerActive: isActive,
        startTimer,
        pauseTimer,
        restartTimer,
        isTimeOut,
        setIsTimeOut
    }
}