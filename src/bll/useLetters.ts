import {useState} from "react";

function getRandomWord(dictionary: string[], exclude: string | null, usedWords: Set<string>): string {
    const filtered = dictionary.filter(w => w !== exclude && !usedWords.has(w))
    const pool = filtered.length > 0 ? filtered : dictionary
    return pool[Math.floor(Math.random() * pool.length)]
}

export function useLetters(dictionary: string[]) {
    const [currentWord, setCurrentWord] = useState<string>(()=> getRandomWord(dictionary, null, new Set()))
    const [usedWords, setUsedWords] = useState <Set<string>>(new Set())

    const startLetter = currentWord[0]
    const endLetter = currentWord[currentWord.length - 1]

    const setLetters = () => {
        setCurrentWord(prev => {
            const word = getRandomWord(dictionary, prev, usedWords)
            setUsedWords(prevUsed => new Set(prevUsed).add(word))
            return word
        })
    }

    //TODO добавить const resetUsedWords = () => setUsedWords(new Set()) для того что конпки начать заново

    return {startLetter, endLetter, setLetters, currentWord}
}
