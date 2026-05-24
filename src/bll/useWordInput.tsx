import {useState, useEffect} from "react";
import styles from "../ui/WordInput.module.css";
import dictionary from "../assets/words.json";

export function useWordInput(startLetter: string, endLetter: string) {
    const [inputValue, setInputValue] = useState<string>('')
    const [status, setStatus] = useState<'correct' | 'incorrect' | null>(null)

    const handleInputChange = (value: string) => {
        setInputValue(value)
        setStatus(null)
    }

    useEffect(() => {
        if (inputValue.trim() === '') {
            return;
        }

        const delayDebounce = setTimeout(() => {
            const cleanWord = inputValue.trim().toLowerCase();

            const isCorrect =
                dictionary.includes(cleanWord) &&
                cleanWord.startsWith(startLetter.toLowerCase()) &&
                cleanWord.endsWith(endLetter.toLowerCase());

            setStatus(isCorrect ? 'correct' : 'incorrect');
        }, 500);
        return () => clearTimeout(delayDebounce);
    }, [inputValue, startLetter, endLetter]);

    let inputColor = styles.base
    if(inputValue.trim() !== ''){
        if(status === 'correct') inputColor = styles.positive
        if(status === 'incorrect') inputColor = styles.negative
    }

    return {
        inputValue,
        setInputValue: handleInputChange,
        inputColor
    }

}