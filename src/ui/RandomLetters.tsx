import {PlayerButton} from "./PlayerButton.tsx";
import {useLetters} from "../bll/useLetters.tsx";

export function GetRandomLetters() {
    const {startLetter, endLetter, setLetters} = useLetters()

    return (
        <div style={{display: "flex", gap: "40px", fontSize: "30px"}}>
            <div>{startLetter}</div>
            <div>...</div>
            <div>{endLetter}</div>

            <button onClick={() => {
                setLetters()
            }}>get new letters
            </button>

            <PlayerButton onAction={setLetters} name={"Даня"}/>
            <PlayerButton onAction={setLetters} name={"Артур"}/>
            <PlayerButton onAction={setLetters} name={"Ева"}/>

        </div>
    )
}





