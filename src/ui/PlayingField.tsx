import {useLetters} from "../bll/useLetters.tsx";
import {Button} from "./Button.tsx"
import {WordInput} from "./WordInput.tsx";
import styles from "./PlayingField.module.css"

export function PlayingField() {
    const {startLetter, endLetter, setLetters} = useLetters()

    const handleButtonClick = () => {
        setLetters()
    }

//сброс благодаря key
    const inputKey = `${startLetter}-${endLetter}`;

    return (
        <div className={styles.container}>
            <div className={styles.letters}>
                <p>{startLetter}</p>
                <p>...</p>
                <p>{endLetter}</p>
            </div>

            <WordInput
                key = {inputKey}
                startLetter = {startLetter}
                endLetter = {endLetter}
            />

            <Button text={"new letters"} onAction={handleButtonClick}/>
        </div>
    )
}





