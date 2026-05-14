import {useState} from "react";

export function useLetters () {

    const [startLetter, setStartLetter] = useState(getStartLetter())
    const [endLetter, setEndLetter] = useState(getEndLetter())

    function getStartLetter (){
        const startLetters = "псоквнамрт"
        const randomIndex = Math.floor(Math.random() * startLetters.length)
        return startLetters[randomIndex]
    }

    function getEndLetter (){
        const endLetters = "аоьеийтснл"
        const randomIndex = Math.floor(Math.random() * endLetters.length)
        return endLetters[randomIndex]
    }

    function setLetters () {
        setStartLetter(getStartLetter())
        setEndLetter(getEndLetter())
    }

    return {startLetter, endLetter, setLetters}
}