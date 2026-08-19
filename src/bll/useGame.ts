import {useState} from "react";
import {useLetters} from "./useLetters.ts";
import {useTimer} from "./useTimer.tsx";
import {useWordValidation} from "./useWordValidation.tsx";
import animalsDictionary from "../assets/animals.json"



export function useGame() {
    const [score, setScore] = useState(0)
    const {startLetter, endLetter, setLetters, currentWord} = useLetters(animalsDictionary)
    const {seconds, startTimer, restartTimer, pauseTimer, isTimeOut, setIsTimeOut} = useTimer(10, ()=> setScore(0))
    const {inputValue, setInputValue, status, resetInput} = useWordValidation(
        startLetter,
        endLetter,
        animalsDictionary,
        handleCorrectWord,
    )

    function startNextRound() {
        resetInput()
        setLetters();
        restartTimer();
        setIsTimeOut(false)
    }

    function handleCorrectWord(){
        pauseTimer()
        setScore(prev => prev + 1)
        setTimeout(startNextRound, 500)
    }

    return {startLetter,
        endLetter,
        currentWord,
        startNextRound,
        startTimer,
        inputValue,
        setInputValue,
        status,
        seconds,
        isTimeOut,
        score,
    }

}
