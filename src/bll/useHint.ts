import dictionary from "../assets/words.json"
import {useState} from "react";

interface Parameters {
    startLetter: string,
    endLetter: string
}

export function useHint({startLetter, endLetter}: Parameters) {
    const [hint, setHint] = useState("")

    const generateHint = () => {
        const firstChar = startLetter.toLowerCase();
        const lastChar = endLetter.toLowerCase();

        const matches = dictionary.filter(word =>
            word.startsWith(firstChar) && word.endsWith(lastChar)
        );

        if (matches.length > 0) {
            const randomIndex = Math.floor(Math.random() * matches.length);
            setHint(matches[randomIndex])
        } else {
            setHint("слово не найдено")
        }
    }

    const resetHint = () => setHint("")

    return {hint, generateHint, resetHint}
}