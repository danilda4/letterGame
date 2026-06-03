type Props = {
    score: number
}

export function Score({score}: Props) {
    return (
        <div>
            <p>score: {score}</p>
        </div>
    )
}