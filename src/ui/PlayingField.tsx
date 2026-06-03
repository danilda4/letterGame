import {Button} from "./Button.tsx"
import {WordInput} from "./WordInput.tsx";
import {Timer} from "./Timer.tsx";
import {useGame} from "../bll/useGame.ts";
import styles from "./PlayingField.module.css"
import {Score} from "./Score.tsx";


export function PlayingField() {

    const {startLetter,
        endLetter,
        currentWord,
        startNextRound,
        startTimer,
        inputValue,
        setInputValue,
        status,
        seconds,
        isTimeOut,
        score
    } = useGame()

    return (
        <div className={styles.container}>
            <Score score={score}/>
            <div className={styles.letters}>
                {isTimeOut ? (
                    <div>{currentWord}</div>
                ) : (
                    <>
                        <p>{startLetter}</p>
                        <p>...</p>
                        <p>{endLetter}</p>
                    </>
                )}
            </div>

            <WordInput
                inputValue={inputValue}
                startTimer={startTimer}
                setInputValue={setInputValue}
                status={status}
                isDisabled={isTimeOut}
            />
            <Timer
                seconds={seconds}
            />
            <Button
                text={"new letters"}
                onAction={startNextRound}/>
        </div>
    )
}





