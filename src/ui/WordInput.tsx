import {useWordInput} from "../bll/useWordInput.tsx";

type Props = {
    startLetter: string,
    endLetter: string
}

export function WordInput({startLetter, endLetter}: Props) {
    const {inputValue, setInputValue, inputColor} = useWordInput(startLetter, endLetter)

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value)
    }

    return (
        <div>
            <input type="text"
                   className={inputColor}
                   value={inputValue}
                   onChange={handleInputChange}
            />
        </div>
    )
}