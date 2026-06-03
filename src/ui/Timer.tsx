type Props = {
    seconds: number
}

export function Timer({seconds}: Props) {
    return (
        <div>
            <div>{seconds}</div>
        </div>
    )
}