export function validateWord(inputValue: string, startLetter: string, endLetter: string, dictionary: string[]) {
    const cleanInput = inputValue.trim().toLowerCase().replace(/ё/g, 'е');
    const cleanStart = startLetter.toLowerCase().replace(/ё/g, 'е');
    const cleanEnd = endLetter.toLowerCase().replace(/ё/g, 'е');
    const isCorrect =
        dictionary.some(word => word.toLowerCase().replace(/ё/g, 'е') === cleanInput) &&
        cleanInput.startsWith(cleanStart) &&
        cleanInput.endsWith(cleanEnd);

    if(isCorrect){
        return true
    } else{
        return false
    }
}