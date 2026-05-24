import styles from "./Button.module.css";

type Props = {
    text: string
    onAction: ()=> void | string
}

export function Button({text, onAction}: Props) {
    return (
        <button className={styles.btn} onClick={onAction}>
            {text}
        </button>
    )
}