import {useLetters} from "../bll/useLetters.tsx";
import styles from "./RandomLetters.module.css"
import {Button} from "./Button.tsx"

export function GetRandomLetters() {
    const {startLetter, endLetter, setLetters} = useLetters()

    return (
        <div className={styles.container}>

            <div className={styles.letters}>
                <p>{startLetter}</p>
                <p>...</p>
                <p>{endLetter}</p>
            </div>

            <Button text={"new letters"} onAction={setLetters}/>

        </div>
    )
}





