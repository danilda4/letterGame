import styles from "./WordInput.module.css";

type Props = {
    inputValue: string
    setInputValue: (arg: string) => void
    status: 'correct' | 'incorrect' | null
    startTimer: () => void
    isDisabled: boolean
}


export function WordInput({inputValue, setInputValue, status, startTimer, isDisabled = false,}: Props) {

    let inputColor = styles.base
    if(inputValue.trim() !== ''){
        if(status === 'correct') inputColor = styles.positive
        if(status === 'incorrect') inputColor = styles.negative
    }

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value)
    }

    return (
        <div>
                <input type="text"
                       className={inputColor}
                       value={inputValue}
                       onChange={handleInputChange}
                       disabled={isDisabled}
                       onFocus={startTimer}
                />
        </div>
    )
}