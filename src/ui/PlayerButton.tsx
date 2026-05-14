import {useState} from "react";

type Props = {
    name: string
    onAction: ()=>void
}

export function PlayerButton({name, onAction}:Props) {
    const [score, setScore] = useState(0)

    const handleClick = () => {
        onAction()
        //спросить об этом gemini
        setScore(prev => prev + 1)
    }

    return <button onClick={handleClick}>{name}: {score}</button>
}