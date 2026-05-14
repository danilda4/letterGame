import {GetRandomLetters} from "./ui/RandomLetters.tsx";
import styles from "./App.module.css"

export function App() {

    return (
        <div className={styles.screen}>
            <div className={styles.container}>
                <GetRandomLetters/>
            </div>
        </div>)
}

