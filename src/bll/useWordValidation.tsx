import {useState, useEffect, useRef} from "react";
import {validateWord} from "./validateWord.ts";


export function useWordValidation(
    startLetter: string,
    endLetter: string,
    dictionary: string[],
    onSuccess?: () => void,
) {
    const [inputValue, setInputValue] = useState<string>('')
    const [status, setStatus] = useState<'correct' | 'incorrect' | null>(null)
    const isRoundActive = useRef(true)

    const handleInputChange = (value: string) => {
        setInputValue(value)
        setStatus(null)
    }

    const resetInput = () => {
        isRoundActive.current = false
        setInputValue('')
        setStatus(null)
        setTimeout(() => {
            isRoundActive.current = true
        }, 0)
    }

    useEffect(() => {
        if (inputValue.trim() === '') {
            return;
        }
        if (status === 'correct') return;

        const delayDebounce = setTimeout(() => {

            const isValid = validateWord(inputValue, startLetter, endLetter, dictionary)

            if (isValid) {
                setStatus('correct')
                if (onSuccess) onSuccess()
            } else {
                setStatus('incorrect')
            }

        }, 500);

        return () => clearTimeout(delayDebounce);
    }, [inputValue, onSuccess, dictionary, endLetter, startLetter, status]);


    return {
        inputValue,
        setInputValue: handleInputChange,
        status,
        resetInput
    }

}