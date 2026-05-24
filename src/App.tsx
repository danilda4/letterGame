import {PlayingField} from "./ui/PlayingField.tsx";
import styles from "./App.module.css"

export function App() {

    return (
        <div className={styles.screen}>
            <div className={styles.container}>
                <PlayingField/>
            </div>
        </div>)
}

